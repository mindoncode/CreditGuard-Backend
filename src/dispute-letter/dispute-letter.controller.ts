import { SendMessageCommand, SQSClient } from '@aws-sdk/client-sqs';
import { v4 as uuidv4 } from 'uuid';

import env from '../../config/env';
import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { ResponseBuilder } from '../../shared/response-builder';
import type { S3Service } from '../../shared/s3.service';
import type { DisputeReason } from '../dispute-reason/dispute-reason.types';
import type { DisputeRoundService } from '../dispute-round/dispute-round.service';
import type { DisputeRound } from '../dispute-round/dispute-round.types';
import type { ReportService } from '../report/report.service';
import type { Report } from '../report/report.types';
import type { SubscriptionService } from '../subscriptions/subscription.service';
import type { Subscription } from '../subscriptions/subscription.types';
import type { UserService } from '../user/user.service';
import type { User } from '../user/user.types';
import type { DisputeLetterService } from './dispute-letter.service';
import type {
  DisputeLetter,
  LetterGeneratorBodyType,
  ListDisputeLettersResult,
  ValidatedDisputeLetterRequest,
} from './dispute-letter.types';
import { DisputeLetterResponseEntity } from './dispute-letter.types';
import {
  validateDisputeLetter,
  validateDisputeLetterRequest,
} from './dispute-letter.validator';

export class DisputeLetterController {
  sqsClient: SQSClient;

  public constructor(
    public readonly disputeLetterService: DisputeLetterService,
    public readonly reportService: ReportService,
    public readonly subscriptionService: SubscriptionService,
    public readonly userService: UserService,
    public readonly disputeRoundService: DisputeRoundService,
    public readonly s3Service: S3Service,
  ) {
    this.sqsClient = new SQSClient({});
  }

  public generate: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const disputeRoundId = event.pathParameters?.disputeRoundId ?? '';

    const dbPromises = [];
    dbPromises.push(this.userService.get({ id: claims.sub }));
    dbPromises.push(
      this.subscriptionService.get({
        userId: claims.sub,
      }),
    );
    dbPromises.push(this.reportService.getLatestReport(claims.sub));
    dbPromises.push(this.disputeRoundService.get({ id: disputeRoundId }));

    const responses = await Promise.all(dbPromises);
    const user: User = responses[0] as User;
    const subscription: Subscription = responses[1] as Subscription;
    const latestReport: Report = responses[2] as Report;
    const disputeRound: DisputeRound = responses[3] as DisputeRound;

    if (!disputeRound) {
      return ResponseBuilder.notFound(
        ErrorCode.NotFound,
        'No dispute round found for this user.',
        callback,
      );
    }

    const planName = env.STRIPE_PRODUCT_IDS.find(
      (products) => products.productId === subscription.productId,
    )?.name;

    if (!planName) {
      return ResponseBuilder.notFound(
        ErrorCode.NotFound,
        'No subscription plan found for this user.',
        callback,
      );
    }

    if (!latestReport.s3Key) {
      return ResponseBuilder.notFound(
        ErrorCode.NotFound,
        'No report file found for this user.',
        callback,
      );
    }

    const validatedBody: ValidatedDisputeLetterRequest =
      await validateDisputeLetterRequest(JSON.parse(event.body ?? '{}'));

    if (!validatedBody) {
      return ResponseBuilder.badRequest(
        ErrorCode.BadRequest,
        'Invalid request body',
        callback,
      );
    }

    let letterGeneratorBodies: LetterGeneratorBodyType[] = [];

    const disputeLetters = [];

    let letterConsumer: string;

    if (validatedBody.letterTone === 'Original') {
      letterConsumer = 'LETTER_GENERATE';

      const objectContent = await this.s3Service.getObjectContent(
        env.STORAGE_BUCKET,
        latestReport.s3Key,
      );
      const latestReportJSON = JSON.parse(objectContent);

      letterGeneratorBodies =
        disputeRound.dispute?.disputeReasons?.reduce(
          (
            bureaus: LetterGeneratorBodyType[],
            { title, description, disputeAccounts = [] }: DisputeReason,
          ) => {
            for (let index = 0; index < disputeAccounts?.length || 0; index++) {
              const account = disputeAccounts[index];

              let selectedBureau = bureaus.find(
                (bureau: any) => bureau.bureau_with_issue === account.bureau,
              );

              if (!selectedBureau) {
                selectedBureau = {
                  user_id: claims.sub,
                  letter_uuid: uuidv4(),
                  bureau_with_issue: account.bureau,
                  accounts_with_issues: [],
                  user_documents: [
                    'a copy of my valid photo identification as proof of my identity',
                    'a document reflecting my name and current address',
                    'proof of my Social Security Number as additional proof of my identity',
                  ],
                  scraper_data: latestReport.s3Key,
                  date_of_inquiries: [],
                  tier_plan: planName,
                  telephone_number: user.phone,
                };
                bureaus.push(selectedBureau);
              }
              selectedBureau?.accounts_with_issues?.push({
                bank_name: account.creditorId,
                account_number: account.number,
                list_of_issues: [title],
                issue_description: description,
              });
            }
            return bureaus;
          },
          [],
        ) || [];

      for (let i = 0; i < letterGeneratorBodies.length; i++) {
        const letterGeneratorBody = letterGeneratorBodies[i];

        const disputeLetter: DisputeLetter =
          await this.disputeLetterService.create(
            await validateDisputeLetter({
              disputeRoundId,
              uuid: letterGeneratorBody.letter_uuid,
              bureau: letterGeneratorBody.bureau_with_issue,
              letterTone: validatedBody.letterTone,
              letter: null,
              letterSections: null,
              userId: claims.sub,
              meta: letterGeneratorBody,
            }),
          );
        disputeLetters.push(disputeLetter);

        letterGeneratorBody.scraper_data = latestReportJSON;
      }
    } else {
      letterConsumer = 'LETTER_TONE_MODIFY';

      if (!validatedBody.bureau) {
        return ResponseBuilder.badRequest(
          ErrorCode.BadRequest,
          'missing/invalid Bureau',
          callback,
        );
      }

      const isAlreadyGenerated =
        await this.disputeLetterService.listByDisputeRoundId(disputeRoundId, {
          ...validatedBody,
        });

      if (isAlreadyGenerated?.length) {
        return ResponseBuilder.badRequest(
          ErrorCode.BadRequest,
          'Bureau letter with same tone already exist',
          callback,
        );
      }

      const originalLetter =
        await this.disputeLetterService.listByDisputeRoundId(disputeRoundId, {
          bureau: validatedBody.bureau,
          letterTone: 'Original',
          status: 'Generated',
        });

      if (!originalLetter.length) {
        return ResponseBuilder.badRequest(
          ErrorCode.BadRequest,
          'Bureau original letter not generated yet',
          callback,
        );
      }

      const letterGeneratorBody = {
        user_id: claims.sub,
        letter_uuid: uuidv4(),
        tone: validatedBody.letterTone.toLocaleLowerCase(),
        dispute_letter_section_dict: originalLetter[0].letterSections,
        tier_plan: planName,
      };

      const disputeLetter: DisputeLetter =
        await this.disputeLetterService.create(
          await validateDisputeLetter({
            disputeRoundId,
            uuid: letterGeneratorBody.letter_uuid,
            bureau: validatedBody.bureau,
            letterTone: validatedBody.letterTone,
            letter: null,
            letterSections: null,
            userId: claims.sub,
            meta: letterGeneratorBody,
          }),
        );

      disputeLetters.push(disputeLetter);
      letterGeneratorBodies.push(letterGeneratorBody);
    }

    for (let i = 0; i < letterGeneratorBodies.length; i++) {
      const body = letterGeneratorBodies[i];
      const sendMessageCommand = new SendMessageCommand({
        QueueUrl: env.DISPUTE_LETTER_QUEUE_URL,
        MessageBody: JSON.stringify({ type: letterConsumer, data: body }),
      });
      await this.sqsClient.send(sendMessageCommand);
      console.log('[ letterGeneratorBody LOG ]', {
        ...body,
        scraper_data: null,
      });
    }

    return ResponseBuilder.ok<{ data: { disputeLetters: any } }>(
      {
        data: { disputeLetters },
      },
      callback,
    );
  };

  public listLettersByDisputeRoundId: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    // const claims = event.requestContext.authorizer?.claims;

    const disputeRoundId = event.pathParameters?.disputeRoundId ?? '';

    if (!disputeRoundId) {
      return ResponseBuilder.badRequest(
        ErrorCode.BadRequest,
        'Missing/Invalid Dispute Round Id',
        callback,
      );
    }

    const letters: DisputeLetter[] =
      await this.disputeLetterService.listByDisputeRoundId(disputeRoundId);

    return ResponseBuilder.ok<ListDisputeLettersResult>(
      {
        data: letters.map(
          (letter: DisputeLetter) =>
            new DisputeLetterResponseEntity(letter, 'me'),
        ),
      },
      callback,
    );
  };
}
