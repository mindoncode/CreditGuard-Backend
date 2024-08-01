import type { InferType } from 'yup';

import type { Report } from '../report/report.types';
import { ReportResponseEntity } from '../report/report.types';
import type schema from './creditScore.schema';

export type CreditScore = {
  id: number;
  score: number | null;
  minScore: number | null;
  maxScore: number | null;
  difference: number | null;
  lenderRank: string | null;
  riskFactor: string | null;
  bureau: string;
  reportId?: number;
  report?: Report;
};

export type ValidatedCreditScore = InferType<typeof schema>;

export class CreditScoreResponseEntity {
  id?: number;

  score: number | null;

  minScore: number | null;

  maxScore: number | null;

  difference: number | null;

  lenderRank: string | null;

  riskFactor: string | null;

  bureau: string;

  reportId?: number;

  report?: ReportResponseEntity;

  constructor(creditScore: CreditScore, caller: string) {
    if (caller === 'creditScore') {
      this.id = creditScore.id;
    }
    this.id = creditScore.id;
    this.score = creditScore.score;
    this.minScore = creditScore.minScore;
    this.maxScore = creditScore.maxScore;
    this.difference = creditScore.difference;
    this.lenderRank = creditScore.lenderRank;
    this.riskFactor = creditScore.riskFactor;
    this.bureau = creditScore.bureau;
    if (creditScore.reportId) {
      this.reportId = creditScore.reportId;
    }
    if (creditScore.report) {
      this.report = new ReportResponseEntity(creditScore.report, caller);
    }
  }
}

export type CreateCreditScoreResult = {
  data: CreditScoreResponseEntity;
};

export type GetCreditScoresResult = {
  data: CreditScoreResponseEntity[];
};

export type ListCreditScoresResult = {
  data: CreditScoreResponseEntity[];
};
