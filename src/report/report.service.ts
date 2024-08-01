import { ErrorCode } from '../../shared/error-codes';
import { NotFoundResult } from '../../shared/errors';
import type { ProcessedReport } from '../../shared/report-ingestion.sercice';
import { processReportNetworkData } from '../../shared/report-ingestion.sercice';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import {
  alertsGenerator,
  identityIqReportSanitizer,
  privacyGuardReportSanitizer,
  smartCreditReportSanitizer,
} from '../../shared/utilities';
import type { AccountRepository } from '../account/account.repository';
import type { ValidatedAccount } from '../account/account.types';
import type { CreditScoreRepository } from '../credit-score/creditScore.repository';
import type { ValidatedCreditScore } from '../credit-score/creditScore.types';
import type { CreditorRepository } from '../creditor/creditor.repository';
import type { ValidatedCreditor } from '../creditor/creditor.types';
import type { CustomerStatementRepository } from '../customer-statement/customerStatement.repository';
import type { ValidatedCustomerStatement } from '../customer-statement/customerStatement.types';
import type { InquiryRepository } from '../inquiry/inquiry.repository';
import type { ValidatedInquiry } from '../inquiry/inquiry.types';
import type { PersonalInformationRepository } from '../personal-information/personalInformation.repository';
import type { ValidatedPersonalInformation } from '../personal-information/personalInformation.types';
import type { ReportAlertRepository } from '../report-alert/report-alert.repository';
import type { SummaryRepository } from '../summary/summary.repository';
import type { ValidatedSummary } from '../summary/summary.types';
import type { ReportRepository } from './report.repository';
import type { Report, ValidatedReport } from './report.types';
import { validateReport } from './report.validator';

export class ReportService {
  public constructor(
    private readonly reportRepository: ReportRepository,
    private readonly personalInformationRepository: PersonalInformationRepository,
    private readonly customerStatementRepository: CustomerStatementRepository,
    private readonly creditScoreRepository: CreditScoreRepository,
    private readonly summaryRepository: SummaryRepository,
    private readonly accountRepository: AccountRepository,
    private readonly creditorRepository: CreditorRepository,
    private readonly inquiryRepository: InquiryRepository,
    private readonly reportAlertRepository: ReportAlertRepository,
  ) {}

  public async create(data: ValidatedReport): Promise<Report> {
    return this.reportRepository.create(data);
  }

  public async getLatestReport(userId: string): Promise<Report> {
    const report: Report = await this.reportRepository.getLatest({ userId });
    if (!report) {
      throw new NotFoundResult(
        ErrorCode.Unknown,
        `No report found for user ID, ${userId}`,
      );
    }
    return report;
  }

  public async listMyReports(
    where: { userId: string },
    offset: number,
    limit: number,
    orderBy: 'createdAt' | 'updatedAt',
    order: 'ASC' | 'DESC',
  ): Promise<{ count: number; rows: Report[] }> {
    return this.reportRepository.list(where, offset, limit, orderBy, order);
  }

  public async processCreditReport(
    userId: string,
    s3Key: string,
    objectContent: { [key: string]: any },
    provider: string,
    type: string = 'report',
  ): Promise<number> {
    const splitDate = objectContent.general_info?.report_date.split('/');

    let reportData: Partial<ProcessedReport> = {};

    if (type !== 'report') reportData = processReportNetworkData(objectContent);

    const validatedReport = await validateReport({
      ...(type === 'report'
        ? {
            name: objectContent.general_info?.name,
            reference: objectContent.general_info?.reference,
            date: `${splitDate[2]}-${`0${splitDate[0]}`.slice(-2)}-${`0${splitDate[1]}`.slice(-2)}T00:00:00.000Z`,
            provider,
          }
        : { ...reportData.generalInfo, provider: `${provider}-JSON` }),
      s3Key,
      userId,
    });

    const { sequelize } = SequelizeConnectionBuilder;

    const previousReport = await this.reportRepository.getLatest({
      userId,
      provider: type === 'report' ? provider : `${provider}-JSON`,
    });

    if (previousReport?.reference === validatedReport.reference) {
      return previousReport.id;
    }

    const generatedReport = await sequelize.transaction(async (transaction) => {
      const report = await this.reportRepository.create(validatedReport, {
        transaction,
      });

      let personalInformation: ValidatedPersonalInformation[] = [];
      let customerStatements: ValidatedCustomerStatement[] = [];
      let creditScores: ValidatedCreditScore[] = [];
      let summaries: ValidatedSummary[] = [];
      let accounts: ValidatedAccount[] = [];
      let inquiries: ValidatedInquiry[] = [];
      let creditorContacts: ValidatedCreditor[] = [];

      if (type !== 'report') {
        personalInformation =
          reportData.personalInformation?.map((data) => ({
            ...data,
            reportId: report.id.toString(),
          })) || [];
        customerStatements =
          reportData.customerStatements?.map((data) => ({
            ...data,
            reportId: report.id.toString(),
          })) || [];
        creditScores =
          reportData.creditScores?.map((data) => ({
            ...data,
            reportId: report.id.toString(),
          })) || [];
        summaries =
          reportData.summaries?.map((data) => ({
            ...data,
            reportId: report.id.toString(),
          })) || [];
        accounts =
          reportData.accounts?.map((data) => ({
            ...data,
            reportId: report.id.toString(),
          })) || [];
        inquiries =
          reportData.inquiries?.map((data) => ({
            ...data,
            reportId: report.id.toString(),
          })) || [];
        creditorContacts =
          reportData.creditorContacts?.map((data) => ({
            ...data,
            reportId: report.id.toString(),
          })) || [];
      } else if (provider === 'IdentityIQ') {
        personalInformation = identityIqReportSanitizer.getPersonalInformation(
          objectContent.personal_information ?? {},
          report.id.toString(),
        );
        customerStatements = identityIqReportSanitizer.getCustomerStatement(
          objectContent.customer_statement ?? {},
          report.id.toString(),
        );
        creditScores = identityIqReportSanitizer.getCreditScore(
          objectContent.credit_score ?? {
            credit_score: {},
            risk_factors: {},
          },
          report.id.toString(),
        );
        summaries = identityIqReportSanitizer.getSummary(
          objectContent.summary ?? {},
          report.id.toString(),
        );
        accounts = identityIqReportSanitizer.getAccount(
          objectContent.account_history ?? {},
          report.id.toString(),
        );
        inquiries = identityIqReportSanitizer.getInquiries(
          objectContent.inquiries ?? [],
          report.id.toString(),
        );
        creditorContacts = identityIqReportSanitizer.getCreditorContacts(
          objectContent.creditor_contacts ?? [],
          report.id.toString(),
        );
      } else if (provider === 'SmartCredit') {
        personalInformation = smartCreditReportSanitizer.getPersonalInformation(
          objectContent.personal_information ?? {},
          report.id.toString(),
        );
        customerStatements = smartCreditReportSanitizer.getCustomerStatement(
          objectContent.customer_statement ?? {},
          report.id.toString(),
        );
        creditScores = smartCreditReportSanitizer.getCreditScore(
          objectContent.credit_score ?? {
            credit_score: {},
            risk_factors: {},
          },
          report.id.toString(),
        );
        summaries = smartCreditReportSanitizer.getSummary(
          objectContent.summary ?? {},
          report.id.toString(),
        );
        accounts = smartCreditReportSanitizer.getAccount(
          objectContent.account_history ?? {},
          report.id.toString(),
        );
        inquiries = smartCreditReportSanitizer.getInquiries(
          objectContent.inquiries ?? [],
          report.id.toString(),
        );
        creditorContacts = smartCreditReportSanitizer.getCreditorContacts(
          objectContent.creditor_contacts ?? [],
          report.id.toString(),
        );
      } else if (provider === 'PrivacyGuard') {
        personalInformation =
          privacyGuardReportSanitizer.getPersonalInformation(
            objectContent.personal_information ?? {},
            report.id.toString(),
          );
        customerStatements = privacyGuardReportSanitizer.getCustomerStatement(
          objectContent.consumer_statement ?? {},
          report.id.toString(),
        );
        creditScores = privacyGuardReportSanitizer.getCreditScore(
          objectContent.personal_information ?? {},
          report.id.toString(),
        );
        summaries = privacyGuardReportSanitizer.getSummary(
          objectContent.summary ?? {},
          report.id.toString(),
        );
        accounts = privacyGuardReportSanitizer.getAccount(
          {
            revolving_credit_accounts: objectContent.revolving_credit_accounts,
            real_estate_credit_accounts:
              objectContent.real_estate_credit_accounts,
            installment_credit_accounts:
              objectContent.installment_credit_accounts,
            open_accounts: objectContent.open_accounts,
            collection_accounts: objectContent.collection_accounts,
            other_accounts: objectContent.other_accounts,
            derogatory_information: objectContent.derogatory_information,
          },
          report.id.toString(),
        );
        inquiries = privacyGuardReportSanitizer.getInquiries(
          objectContent.credit_inquiries ?? [],
          report.id.toString(),
        );
        creditorContacts = privacyGuardReportSanitizer.getCreditorContacts(
          objectContent.creditor_contact_information ?? [],
          report.id.toString(),
        );
      }

      await this.personalInformationRepository.bulkCreate(personalInformation, {
        transaction,
      });
      await this.customerStatementRepository.bulkCreate(customerStatements, {
        transaction,
      });
      await this.creditScoreRepository.bulkCreate(creditScores, {
        transaction,
      });
      await this.summaryRepository.bulkCreate(summaries, {
        transaction,
      });
      await this.accountRepository.bulkCreate(accounts, {
        transaction,
      });
      await this.inquiryRepository.bulkCreate(inquiries, {
        transaction,
      });
      await this.creditorRepository.bulkCreate(creditorContacts, {
        transaction,
      });
      return report.id;
    });

    let alerts: any[] = [];
    const currentReport = await this.reportRepository.get({
      userId,
      id: generatedReport,
    });
    if (previousReport && previousReport.provider === currentReport.provider) {
      alerts = await this.processCreditReportAlerts(
        currentReport,
        previousReport,
      );
    }
    await this.reportAlertRepository.bulkCreate([
      {
        bureau: 'ALL',
        alertType: 'REPORT',
        action: 'ADDED',
        message: `The credit report update is now ready`,
        meta: {
          report: currentReport,
        },
        reportId: currentReport.id,
      },
      ...alerts,
    ]);

    return generatedReport;
  }

  public async processCreditReportAlerts(
    currentReport: Report,
    previousReport: Report,
  ) {
    const [
      currentCreditScores,
      previousCreditScores,
      currentPersonalInformation,
      previousPersonalInformation,
      currentAccounts,
      previousAccounts,
    ] = await Promise.all([
      this.creditScoreRepository.list({ reportId: currentReport.id }),
      this.creditScoreRepository.list({ reportId: previousReport.id }),
      this.personalInformationRepository.list({ reportId: currentReport.id }),
      this.personalInformationRepository.list({ reportId: previousReport.id }),
      this.accountRepository.list({ reportId: currentReport.id }),
      this.accountRepository.list({ reportId: previousReport.id }),
    ]);

    const creditScoresDifference: any[] = alertsGenerator.getCreditScoreAlerts(
      currentCreditScores,
      previousCreditScores,
    );

    const personalInformationDifference: any[] =
      alertsGenerator.getPersonalInformationAlerts(
        currentPersonalInformation,
        previousPersonalInformation,
      );

    const accountDifference: any[] = alertsGenerator.getAccountAlerts(
      currentAccounts,
      previousAccounts,
    );

    return [
      ...creditScoresDifference,
      ...personalInformationDifference,
      ...accountDifference,
    ].map((alert) => ({ ...alert, reportId: currentReport.id }));
  }
}
