import type { InferType } from 'yup';

import type { DisputeReason } from '../dispute-reason/dispute-reason.types';
import type { DisputeRound } from '../dispute-round/dispute-round.types';
import type { User } from '../user/user.types';
import { UserResponseEntity } from '../user/user.types';
import type { disputeRequestSchema, disputeSchema } from './dispute.schema';

export type Dispute = {
  id: number;
  userId?: string;
  user?: User;
  disputeReasons?: DisputeReason[];
  disputeRounds?: DisputeRound[];
  createdAt: Date;
};

export type ValidatedDispute = InferType<typeof disputeSchema>;

export class DisputeResponseEntity {
  id?: number;

  disputeReasons?: DisputeReason[];

  disputeRounds?: DisputeRound[];

  userId?: string;

  user?: UserResponseEntity;

  createdAt: Date;

  constructor(dispute: Dispute, caller: string) {
    if (caller === 'me') {
      this.id = dispute.id;
    }
    if (dispute.userId) {
      this.userId = dispute.userId;
    }
    if (dispute.user) {
      this.user = new UserResponseEntity(dispute.user, caller);
    }
    if (dispute.disputeReasons) {
      this.disputeReasons = dispute.disputeReasons; // TODO: new DisputeReasonEntity(dispute.reasons, caller);
    }
    if (dispute.disputeRounds) {
      this.disputeRounds = dispute.disputeRounds; // TODO: new DisputeRoundEntity(dispute.reasons, caller);
    }
    this.createdAt = dispute.createdAt;
  }
}

export type ValidatedDisputeRequest = InferType<typeof disputeRequestSchema>;

export type CreateDisputeResult = {
  data: DisputeResponseEntity;
};
export type GetDisputeResult = {
  data: DisputeResponseEntity;
};
export type ListDisputeResult = {
  data: DisputeResponseEntity[];
};
