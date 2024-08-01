import type { AnyObject, InferType } from 'yup';

import type { Dispute } from '../dispute/dispute.types';
import type {
  disputeLetterRequestSchema,
  disputeLetterSchema,
} from './dispute-letter.schema';

export type DisputeLetter = {
  id: number;
  uuid: string;
  bureau: string;
  letterTone: string;
  letterSections: object | null;
  letter: string | null;
  disputeRoundId?: number;
  disputeRound?: Dispute;
  createdAt: Date;
  status: string;
};

export type LetterGeneratorBodyType = {
  user_id: string;
  letter_uuid: string;
  bureau_with_issue?: string;
  scraper_data?: string | [{ [key: string]: any }];
  date_of_inquiries?: string[];
  accounts_with_issues?: {
    bank_name: string;
    account_number: string;
    list_of_issues: string[];
    issue_description: string;
  }[];
  dispute_letter_section_dict?: AnyObject | null;
  user_documents?: string[];
  tier_plan: string;
  telephone_number?: string;
};

export type ValidatedDisputeLetterRequest = InferType<
  typeof disputeLetterRequestSchema
>;
export type ValidatedDisputeLetter = InferType<typeof disputeLetterSchema>;

export class DisputeLetterResponseEntity {
  id?: number;

  uuid?: string;

  bureau: string;

  letterTone: string;

  letterSections?: object | null;

  letter?: string | null;

  disputeRoundId?: number;

  disputeRound?: Dispute;

  createdAt: Date;

  status: string;

  constructor(disputeLetter: DisputeLetter, caller: string) {
    if (caller === 'me') {
      this.id = disputeLetter.id;
    }
    if (caller === 'me') {
      this.uuid = disputeLetter.uuid;
    }
    this.bureau = disputeLetter.bureau;
    this.letterTone = disputeLetter.letterTone;
    this.letterSections = disputeLetter.letterSections;
    this.letter = disputeLetter.letter;
    if (caller === 'me') {
      this.disputeRoundId = disputeLetter.disputeRoundId;
    }
    if (caller === 'me') {
      this.disputeRound = disputeLetter.disputeRound;
    }
    this.createdAt = disputeLetter.createdAt;
    this.status = disputeLetter.status;
  }
}

export type CreateDisputeLetterResult = {
  data: DisputeLetterResponseEntity;
};

export type GetDisputeLettersResult = {
  data: DisputeLetterResponseEntity;
};

export type ListDisputeLettersResult = {
  data: DisputeLetterResponseEntity[];
};
