import type { InferType } from 'yup';

import type { Dispute } from '../dispute/dispute.types';
import type { DisputeAccount } from '../dispute-account/dispute-account.types';
import type {
  disputeReasonsArraySchema,
  disputeReasonSchema,
} from './dispute-reason.schema';

export type DisputeReason = {
  id: number;
  title: string;
  isCustom: boolean | undefined;
  actApplied: string[];
  filesAttached: string[];
  description: string;
  meta: any;
  disputeId?: string;
  dispute?: Dispute;
  disputeAccounts?: DisputeAccount[];
  createdAt: Date;
};

export type ValidatedDisputeReason = InferType<typeof disputeReasonSchema>;
export type ValidatedDisputeReasonsArray = InferType<
  typeof disputeReasonsArraySchema
>;
