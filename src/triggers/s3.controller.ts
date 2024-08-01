import type { S3Event, S3Handler } from 'aws-lambda';

import type { S3Service } from '../../shared/s3.service';
import type { DisputeLetterService } from '../dispute-letter/dispute-letter.service';
import type { ReportService } from '../report/report.service';

export class S3Controller {
  constructor(
    private readonly s3Service: S3Service,
    private readonly reportService: ReportService,
    private readonly disputeLetterService: DisputeLetterService,
  ) {}

  public processJsonFiles: S3Handler = async (
    event: S3Event,
  ): Promise<void> => {
    // e.g. credit-reports/21eebe08-9904-11ee-b9d1-0242ac120002/IdentityIQ/17156562.06699_report.json
    const creditReportFilePathRegex =
      /^credit-reports\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/([a-zA-Z-]+)\/([0-9_.]+)(report|json_file)\.json$/i;

    // e.g. dispute-letters/21eebe08-9904-11ee-b9d1-0242ac120002/171565620.6699_dispute_letter.json
    const disputeLetterFilePathRegex =
      /^dispute-letters\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/([0-9_.]+)dispute_letter\.json$/i;

    for (let i = 0; i < event.Records.length; i++) {
      const record = event.Records[i];
      console.log('[ PROCESSING ]', record.s3.object.key);

      const creditReportFileMatch = creditReportFilePathRegex.exec(
        record.s3.object.key,
      );
      const disputeLetterFileMatch = disputeLetterFilePathRegex.exec(
        record.s3.object.key,
      );

      if (creditReportFileMatch) {
        const userId = creditReportFileMatch[1];
        const provider =
          {
            IdentityIQ: 'IdentityIQ',
            'privacy-guard': 'PrivacyGuard',
            'smart-credit': 'SmartCredit',
          }[creditReportFileMatch[2]] || creditReportFileMatch[2];
        const filename = creditReportFileMatch[3];
        const timestamp = filename?.split('.')[0];
        const type = creditReportFileMatch[4];

        console.log(`User ID: ${userId}`);
        console.log(`Provider: ${provider}`);
        console.log(`Filename: ${filename}`);
        console.log(`Timestamp: ${timestamp}`);
        console.log(`ReportType: ${type}`);

        const objectContent = await this.s3Service.getObjectContent(
          record.s3.bucket.name,
          record.s3.object.key,
        );
        let jsonContent = JSON.parse(objectContent);
        console.log('File Content:', jsonContent);

        if (type === 'report') {
          jsonContent = jsonContent.reduce(
            (data: any, obj: any) => ({ ...data, ...obj }),
            {},
          );
        } else {
          jsonContent = { ...jsonContent[0] };
        }
        console.log('Report Content:', jsonContent);

        await this.reportService.processCreditReport(
          userId,
          record.s3.object.key,
          jsonContent,
          provider,
          type,
        );
      } else if (disputeLetterFileMatch) {
        const userId = disputeLetterFileMatch[1];
        const filename = disputeLetterFileMatch[2];
        const timestamp = filename?.split('.')[0];

        console.log(`User ID: ${userId}`);
        console.log(`Filename: ${filename}`);
        console.log(`Timestamp: ${timestamp}`);

        const objectContent = await this.s3Service.getObjectContent(
          record.s3.bucket.name,
          record.s3.object.key,
        );
        const jsonContent = JSON.parse(objectContent);
        console.log('File Content:', jsonContent[0]);

        await this.disputeLetterService.addLetter(
          {
            letterSections: jsonContent.dispute_letter_sections_dict ?? null,
            letter: jsonContent.dispute_letter,
            status: 'Generated',
          },
          {
            uuid: jsonContent.letter_uuid,
          },
        );
      } else {
        console.log('[ NO MATCH FOUND ]', record.s3.object.key);
      }

      console.log('[ PROCESSED SUCCESSFULLY ]');
    }
  };
}
