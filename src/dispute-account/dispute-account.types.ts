import type { InferType } from 'yup';

import type { Dispute } from '../dispute/dispute.types';
import type {
  disputeAccountsArraySchema,
  disputeAccountSchema,
} from './dispute-account.schema';

export type DisputeAccount = {
  id: number;
  creditorId: string;
  number: string;
  bureau: string;
  status?: string;
  disputeReasonId?: string;
  disputeReason?: Dispute;
  createdAt: Date;
};

export type ValidatedDisputeAccount = InferType<typeof disputeAccountSchema>;
export type ValidatedDisputeAccountArray = InferType<
  typeof disputeAccountsArraySchema
>;
