import type { AnyObject, InferType } from 'yup';

import type { Dispute } from '../dispute/dispute.types';
import type {
  disputeRoundSchema,
  disputeRoundStatusSchema,
} from './dispute-round.schema';

export type DisputeRound = {
  id: number;
  round: number;
  disputeId?: string;
  dispute?: Dispute;
  status: string;
  lettersSent: AnyObject;
  createdAt: Date;
};

export type ValidatedDisputeRound = InferType<typeof disputeRoundSchema>;

export type ValidatedDisputeRoundStatus = InferType<
  typeof disputeRoundStatusSchema
>;
