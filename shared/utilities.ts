import type { Readable } from 'stream';

import type { Account, ValidatedAccount } from '../src/account/account.types';
import type {
  CreditScore,
  ValidatedCreditScore,
} from '../src/credit-score/creditScore.types';
import type { ValidatedCreditor } from '../src/creditor/creditor.types';
import type { ValidatedCustomerStatement } from '../src/customer-statement/customerStatement.types';
import type { ValidatedInquiry } from '../src/inquiry/inquiry.types';
import type {
  PersonalInformation,
  ValidatedPersonalInformation,
} from '../src/personal-information/personalInformation.types';
import type { ValidatedSummary } from '../src/summary/summary.types';
import { Constants } from './constants';

export const getUrlRegex = () => {
  const protocol = '(?:(?:[a-z]+:)?//)';
  const auth = '(?:\\S+(?::\\S*)?@)?';
  const ipv4 =
    '((?:[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])[.]){3}(?:[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])';
  const host = '(?:(?:[a-z\\u00a1-\\uffff0-9][-_]*)*[a-z\\u00a1-\\uffff0-9]+)';
  const ipv6 =
    '\\[(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]).){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]).){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\\]';
  const domain =
    '(?:\\.(?:[a-z\\u00a1-\\uffff0-9]-*)*[a-z\\u00a1-\\uffff0-9]+)*';
  const tld = '(?:\\.(?:[a-z\\u00a1-\\uffff]{2,}))\\.?';
  const port = '(?::\\d{2,5})?';
  const path = '(?:[/?#][^\\s"]*)?';

  const regex = `^(?:${protocol}|www\\.)${auth}(?:localhost|${ipv4}|${ipv6}|${host}${domain}${tld})${port}${path}$`;

  return new RegExp(regex, 'ig');
};

const scoreRanks = [
  { max: 579, rank: 'Poor' },
  { max: 669, rank: 'Unfavorable' },
  { max: 739, rank: 'Fair' },
  { max: 799, rank: 'Good' },
  { max: 850, rank: 'Excellent' },
];

const accountHistoryStatus = {
  '1': '30',
  '2': '60',
  '3': '90',
  '4': '120',
  '5': '150',
  '6': '180',
  '7': 'PP',
  '8': 'RF',
  '9': 'CO',
  C: 'OK',
  E: 'OK',
  G: 'CO',
  H: 'RF',
  J: 'VS',
  K: 'RF',
  L: 'CO',
  U: '',
  Y: '',
  NA: '',
  '30': '30',
  '60': '60',
  '90': '90',
  '120': '120',
  '150': '150',
  '180': '180',
  PP: 'PP',
  RF: 'RF',
  CO: 'CO',
  OK: 'OK',
  ' ': '',
};

export const streamToString = (stream: Readable): Promise<string> => {
  const chunks: Uint8Array[] = [];
  return new Promise((resolve, reject) => {
    stream.on('data', (chunk) => chunks.push(chunk));
    stream.on('error', reject);
    stream.on('end', () => resolve(Buffer.concat(chunks).toString('utf-8')));
  });
};

const sanitizeAndConvertDollar = (input: string): number | null => {
  if (input) {
    // Remove non-numeric characters except for the decimal point
    const sanitizedString = input.replace(/[^\d.-]/g, '');
    // Convert the sanitized string to a number
    const result = parseFloat(sanitizedString);
    // Get the desired output format (remove cents)
    return Math.round(result) || null;
  }
  return null;
};

const sanitizeAndRestructureDate = (input: string): string | null => {
  if (input) {
    if (input.includes('-')) {
      // Handle "YYYY-MM-DD" format directly
      const dateParts = input.split('-');
      if (dateParts.length === 3) {
        return `${dateParts[0]}-${dateParts[1].length === 1 ? '0' : ''}${dateParts[1]}-${dateParts[2].length === 1 ? '0' : ''}${dateParts[2]}T00:00:00.000Z`;
      }
      if (dateParts.length === 2) {
        return `${dateParts[0]}-${dateParts[1].length === 1 ? '0' : ''}${dateParts[1]}-01T00:00:00.000Z`;
      }
      if (dateParts.length === 1) {
        return `${dateParts[0]}-01-01T00:00:00.000Z`;
      }
    } else if (input.includes('/')) {
      // Handle "MM/DD/YYYY" format
      const split = input.split('/');
      if (split.length === 3) {
        return `${split[2]}-${split[0].length === 1 ? '0' : ''}${split[0]}-${split[1].length === 1 ? '0' : ''}${split[1]}T00:00:00.000Z`;
      }
    } else if (input.length === 4) {
      // Handle "YYYY" format
      return `${input}-01-01T00:00:00.000Z`;
    }
  }
  return null;
};

const sanitizeAndConvertAddress = (input: any | string): string | null => {
  let address = '';

  if (typeof input === 'object') {
    const {
      houseNumber,
      streetName,
      streetType,
      direction,
      unit,
      city,
      stateCode,
      postalCode,
    } = input;
    address = `${houseNumber} ${streetName} ${streetType}`;

    if (direction) {
      address += ` ${direction}`;
    }
    if (unit && unit.trim()) {
      address += ` ${unit}`;
    }
    address += ` ${city}, ${stateCode} ${postalCode}`;
  } else if (typeof input === 'string') {
    address = input;
  } else {
    return null;
  }
  const match = address.match(/(.+?)\s(\d{5}(?:-\d{4})?)$/);
  return match ? `${match[1]} ${match[2]}` : null;
};

const sanitizeString = (input: string | any): string | null => {
  if (input && input !== 'n/a' && input !== '-') {
    return input.trim().replace(/\s+/g, ' ');
  }
  return null;
};

const isAccountSame = (accountNumber1: string, accountNumber2: string) => {
  const accountNumberDigits = Math.min(
    accountNumber1.replace(/\*/g, '').length,
    accountNumber2.replace(/\*/g, '').length,
  );
  return (
    accountNumber1.substring(0, accountNumberDigits) ===
    accountNumber2.substring(0, accountNumberDigits)
  );
};
const getAccountRemarks = (
  paymentHistory: {
    [key: string]: any;
  }[],
): string => {
  const paymentStatus = paymentHistory.map((payment) => payment.status);

  const negativeStatuses = ['CO', 'RF', '30', '60', '90', '120', '150', '180'];
  const positiveStatuses = ['OK'];
  if (negativeStatuses.some((status) => paymentStatus.includes(status)))
    return 'Negative';
  if (positiveStatuses.some((status) => paymentStatus.includes(status)))
    return 'Positive';
  return 'None';
};

const mergeDeepAndSum = (obj1: any, obj2: any) => {
  const result = {};

  const mergeObjects = (target: any, source: any) => {
    const targetData = target;

    Object.keys(source).forEach((key) => {
      if (typeof source[key] === 'object' && source[key] !== null) {
        if (!targetData[key]) {
          targetData[key] = {};
        }
        mergeObjects(targetData[key], source[key]);
      } else {
        targetData[key] = (targetData[key] || 0) + source[key];
      }
    });
  };

  mergeObjects(result, obj1);
  mergeObjects(result, obj2);
  return result;
};

export const identityIqReportSanitizer = {
  getPersonalInformation: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedPersonalInformation[] => {
    const personalInformation: ValidatedPersonalInformation[] = [];
    for (let i = 0; i < Constants.BUREAUS.length; i++) {
      const bureauName = Constants.BUREAUS[i];
      const data = rootObject[bureauName];
      if (data) {
        personalInformation.push({
          name: data.name.split(';')[0],
          knownAs: data.also_known_as,
          former: data.former,
          dateOfBirth: sanitizeAndRestructureDate(data.date_of_birth),
          currentAddresses:
            data['current_address(es)']
              ?.split(';')
              ?.map((holder: string) =>
                sanitizeAndConvertAddress(holder?.trim()),
              ) || [],
          previousAddresses:
            data['previous_address(es)']
              ?.split(';')
              ?.map((holder: string) =>
                sanitizeAndConvertAddress(holder?.trim()),
              ) || [],
          employers:
            data.employers
              ?.split(';')
              ?.map((holder: string) => holder.trim()) || [],
          bureau: bureauName,
          reportId,
        });
      }
    }
    return personalInformation;
  },
  getCustomerStatement: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedCustomerStatement[] => {
    const customerStatements: ValidatedCustomerStatement[] = [];
    for (let i = 0; i < Constants.BUREAUS.length; i++) {
      const bureauName = Constants.BUREAUS[i];
      const data = rootObject[bureauName];
      if (data) {
        customerStatements.push({
          statement: data,
          bureau: bureauName,
          reportId,
        });
      }
    }
    return customerStatements;
  },

  getCreditScore: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedCreditScore[] => {
    const creditScores: ValidatedCreditScore[] = [];
    for (let i = 0; i < Constants.BUREAUS.length; i++) {
      const bureauName = Constants.BUREAUS[i];
      const creditScore = rootObject.credit_score[bureauName];
      const riskFactor = rootObject.risk_factors[bureauName];
      if (creditScore) {
        const limits = creditScore.score_scale.split('-');

        creditScores.push({
          score: creditScore.credit_score || 0,
          minScore: limits[0] || 300,
          maxScore: limits[1] || 850,
          lenderRank: scoreRanks.find(
            ({ max }) => +creditScore.credit_score <= max,
          )?.rank,
          riskFactor,
          bureau: bureauName,
          reportId,
        });
      }
    }
    return creditScores;
  },

  getSummary: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedSummary[] => {
    const summaries: ValidatedSummary[] = [];
    for (let i = 0; i < Constants.BUREAUS.length; i++) {
      const bureauName = Constants.BUREAUS[i];
      const summary = rootObject[bureauName];
      if (summary) {
        summaries.push({
          totalAccounts: Number(summary.total_accounts) || 0,
          openAccounts: Number(summary.open_accounts) || 0,
          closedAccounts: Number(summary.closed_accounts) || 0,
          delinquentAccounts: Number(summary.delinquent) || 0,
          derogatoryAccounts: Number(summary.derogatory) || 0,
          collection: Number(summary.collection) || 0,
          balance: sanitizeAndConvertDollar(summary.balances),
          payments: sanitizeAndConvertDollar(summary.payments),
          publicRecords: Number(summary.public_records) || 0,
          inquiries: Number(summary['inquiries(2_years)']) || 0,
          bureau: bureauName,
          reportId,
        });
      }
    }
    return summaries;
  },

  getAccount: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedAccount[] => {
    const accounts: ValidatedAccount[] = [];
    const accountNames = Object.keys(rootObject);
    for (let i = 0; i < accountNames.length; i++) {
      const accountKey = accountNames[i];
      const root: any = rootObject[accountKey];
      for (let j = 0; j < Constants.BUREAUS.length; j++) {
        const bureauName = Constants.BUREAUS[j];
        const account = root[bureauName];

        if (account?.['account_#']) {
          const paymentHistory = root.two_year_payment_history
            ?.map((payment: any) => ({
              month: payment.month || null,
              year: Number(payment.year) || null,
              status: payment[bureauName.toLowerCase()]?.toUpperCase() || '',
            }))
            .slice(0, 24);
          accounts.push({
            balance: sanitizeAndConvertDollar(account.balance),
            bureauCode: account.bureau_code,
            comments: account.comments,
            creditLimit: sanitizeAndConvertDollar(account.credit_limit),
            creditor: root.original_account_name,
            creditorId: accountKey,
            dateOpened: sanitizeAndRestructureDate(account.date_opened),
            highCredit: sanitizeAndConvertDollar(account.high_credit),
            lastActive: sanitizeAndRestructureDate(account.date_last_active),
            lastPayment: sanitizeAndRestructureDate(
              account.date_of_last_payment,
            ),
            lastReported: sanitizeAndRestructureDate(account.last_reported),
            monthlyPayment: sanitizeAndConvertDollar(account.monthly_payment),
            number: account['account_#']?.replace('-', ''),
            pastDue: sanitizeAndConvertDollar(account.past_due),
            paymentHistory,
            paymentStatus: account.payment_status,
            status: account.account_status,
            termMonths: Number(account['no._of_months_(terms)']) || null,
            type: account.account_type,
            typeDetail: account.account_type___detail,
            remarks: getAccountRemarks(paymentHistory),
            bureau: bureauName,
            reportId,
          });
        }
      }
    }
    return accounts;
  },

  getInquiries: (rootObject: any[], reportId: string): ValidatedInquiry[] => {
    const inquiries: ValidatedInquiry[] = rootObject.map((inquiry: any) => {
      const inquiryDate = inquiry.date_of_inquiry?.trim();
      const inquiryDateParts = inquiryDate ? inquiryDate?.split('/') : null;

      return {
        creditor: inquiry.creditor_name?.trim() || '',
        type: inquiry.type_of_business?.trim() || '',
        date:
          inquiryDateParts?.length === 3
            ? `${inquiryDateParts[2]}-${inquiryDateParts[0]}-${inquiryDateParts[1]}T00:00:00.000Z`
            : null,
        bureau: inquiry.credit_bureau?.trim() || '',
        reportId,
      };
    });
    return inquiries;
  },

  getCreditorContacts: (
    rootObject: any[],
    reportId: string,
  ): ValidatedCreditor[] => {
    const creditors: ValidatedCreditor[] = rootObject.map((creditor: any) => ({
      name: creditor.creditor_name?.trim() || '',
      address: creditor.address?.trim() || '',
      phone: creditor.phone_number?.trim() || '',
      reportId,
    }));
    return creditors;
  },
};

export const smartCreditReportSanitizer = {
  getPersonalInformation: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedPersonalInformation[] => {
    const personalInformation: ValidatedPersonalInformation[] = [];
    for (let i = 0; i < Constants.BUREAUS.length; i++) {
      const bureauName = Constants.BUREAUS[i];
      const data = rootObject[bureauName];
      if (data) {
        personalInformation.push({
          name: data.name.split(';')[0],
          knownAs: sanitizeString(data.also_known_as) || '',
          former: sanitizeString(data.former) || '',
          dateOfBirth: sanitizeAndRestructureDate(data.date_of_birth),
          currentAddresses:
            data['current_address(es)']
              ?.split(';')
              ?.map((addressData: any) =>
                sanitizeString(sanitizeAndConvertAddress(addressData)),
              )
              .filter(Boolean) || [],
          previousAddresses:
            data['previous_address(es)']
              ?.split(';')
              ?.map((addressData: any) =>
                sanitizeString(sanitizeAndConvertAddress(addressData)),
              )
              .filter(Boolean) || [],
          employers:
            data.employers
              ?.split(';')
              ?.map((holder: string) => holder.trim()) || [],
          bureau: bureauName,
          reportId,
        });
      }
    }
    return personalInformation;
  },

  getCustomerStatement: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedCustomerStatement[] => {
    const customerStatements: ValidatedCustomerStatement[] = [];
    for (let i = 0; i < Constants.BUREAUS.length; i++) {
      const bureauName = Constants.BUREAUS[i];
      const data = rootObject[bureauName];
      if (data) {
        customerStatements.push({
          statement: data,
          bureau: bureauName,
          reportId,
        });
      }
    }
    return customerStatements;
  },

  getCreditScore: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedCreditScore[] => {
    const creditScores: ValidatedCreditScore[] = [];
    for (let i = 0; i < Constants.BUREAUS.length; i++) {
      const bureauName = Constants.BUREAUS[i];
      const creditScore = rootObject.credit_score[bureauName];
      const riskFactor = rootObject.risk_factors[bureauName];
      if (creditScore) {
        creditScores.push({
          score: creditScore.credit_score || 0,
          minScore: 300,
          maxScore: 850,
          lenderRank: scoreRanks.find(
            ({ max }) => +creditScore.credit_score <= max,
          )?.rank,
          riskFactor,
          bureau: bureauName,
          reportId,
        });
      }
    }
    return creditScores;
  },

  getSummary: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedSummary[] => {
    const summaries: ValidatedSummary[] = [];
    for (let i = 0; i < Constants.BUREAUS.length; i++) {
      const bureauName = Constants.BUREAUS[i];
      const summary = rootObject[bureauName];
      if (summary) {
        summaries.push({
          totalAccounts: Number(summary.TotalAccounts) || 0,
          openAccounts: Number(summary.OpenAccounts) || 0,
          closedAccounts: Number(summary.CloseAccounts) || 0,
          delinquentAccounts: Number(summary.DelinquentAccounts) || 0,
          derogatoryAccounts: Number(summary.DerogatoryAccounts) || 0,
          collection: Number(summary.CollectionAccounts) || 0,
          balance: sanitizeAndConvertDollar(summary.TotalBalances),
          payments: sanitizeAndConvertDollar(summary.TotalMonthlyPayments),
          publicRecords: Number(summary.NumberOfRecords) || 0,
          inquiries: Number(summary.NumberInLast2Years) || 0,
          bureau: bureauName,
          reportId,
        });
      }
    }
    return summaries;
  },

  getAccount: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedAccount[] => {
    const accounts: ValidatedAccount[] = [];
    const accountNames = Object.keys(rootObject);
    for (let i = 0; i < accountNames.length; i++) {
      const accountKey = accountNames[i];
      const root: any = rootObject[accountKey];
      for (let j = 0; j < Constants.BUREAUS.length; j++) {
        const bureauName = Constants.BUREAUS[j];
        const account = root[bureauName];

        if (account?.['account_#']) {
          const paymentHistory = root.two_year_payment_history
            ?.map((payment: any) => {
              const status = payment[bureauName] || '';
              return {
                month:
                  [
                    '',
                    'JAN',
                    'FEB',
                    'MAR',
                    'APR',
                    'MAY',
                    'JUN',
                    'JUL',
                    'AUG',
                    'SEP',
                    'OCT',
                    'NOV',
                    'DEC',
                  ][+payment.month] || null,
                year: Number(payment.year.slice(-2)) || null,
                status: accountHistoryStatus[status]?.toUpperCase() || '',
              };
            })
            .slice(0, 24);
          accounts.push({
            balance: sanitizeAndConvertDollar(
              sanitizeString(account.balance) || '',
            ),
            bureauCode: account.bureau_code,
            comments: account.comments || '',
            creditLimit: sanitizeAndConvertDollar(account.credit_limit) || 0,
            creditor: root.original_account_name,
            creditorId: accountKey,
            dateOpened: sanitizeAndRestructureDate(account.date_opened),
            highCredit: sanitizeAndConvertDollar(account.high_credit) || 0,
            lastActive: sanitizeAndRestructureDate(account.date_last_active),
            lastPayment: sanitizeAndRestructureDate(
              account.date_of_last_payment,
            ),
            lastReported: sanitizeAndRestructureDate(account.last_reported),
            monthlyPayment: sanitizeAndConvertDollar(account.monthly_payment),
            number: account['account_#']?.replace('-', ''),
            pastDue: sanitizeAndConvertDollar(account.past_due) || 0,
            paymentHistory,
            paymentStatus: account.payment_status,
            status: account.account_status,
            termMonths: Number(account['no._of_months_(terms)']) || null,
            type: account.account_type,
            typeDetail: account.account_type___detail,
            remarks: getAccountRemarks(paymentHistory),
            bureau: bureauName,
            reportId,
          });
        }
      }
    }
    return accounts;
  },

  getInquiries: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedInquiry[] => {
    const inquiries: ValidatedInquiry[] = rootObject.map((inquiry: any) => {
      return {
        creditor: inquiry.creditor_name?.trim() || '',
        type: inquiry.type_of_business?.trim() || '',
        date: sanitizeAndRestructureDate(inquiry.date_of_inquiry),
        bureau: inquiry.credit_bureau?.trim() || '',
        reportId,
      };
    });
    return inquiries;
  },

  getCreditorContacts: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedCreditor[] => {
    const creditors: ValidatedCreditor[] = rootObject.map((creditor: any) => ({
      name: creditor.creditor_name?.trim() || '',
      address: creditor.address?.trim() || '',
      phone: creditor.phone_number?.trim() || '',
      reportId,
    }));
    return creditors;
  },
};

export const privacyGuardReportSanitizer = {
  getPersonalInformation: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedPersonalInformation[] => {
    const personalInformation: ValidatedPersonalInformation[] = [];
    for (let i = 0; i < Constants.BUREAUS.length; i++) {
      const bureauName = Constants.BUREAUS[i];
      const personalInformationData =
        rootObject?.personal_information?.[bureauName];
      const previousAddressData = rootObject?.previous_addresses?.[bureauName];
      const employerData = rootObject?.employment_details?.[bureauName];
      if (personalInformationData) {
        personalInformation.push({
          name: personalInformationData.name.split(';')[0],
          knownAs: sanitizeString(personalInformationData.also_known_as) || '',
          former: sanitizeString(personalInformationData.former) || '',
          dateOfBirth: sanitizeAndRestructureDate(
            personalInformationData.date_of_birth,
          ),
          currentAddresses:
            personalInformationData.address
              ?.split(';')
              ?.map((address: any) =>
                sanitizeString(sanitizeAndConvertAddress(address)),
              )
              .filter(
                (address: any): address is string =>
                  address !== null && address !== undefined,
              ) || [],
          previousAddresses:
            Object.values(previousAddressData)
              ?.map((address: any) =>
                sanitizeString(sanitizeAndConvertAddress(address)),
              )
              .filter(
                (address): address is string =>
                  address !== null && address !== undefined,
              ) || [],
          employers:
            Object.values(employerData)
              ?.map((employer: any) => sanitizeString(employer))
              .filter(
                (employer): employer is string =>
                  employer !== null && employer !== undefined,
              ) || [],
          bureau: bureauName,
          reportId,
        });
      }
    }
    return personalInformation;
  },

  getCustomerStatement: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedCustomerStatement[] => {
    const customerStatements: ValidatedCustomerStatement[] = [];
    for (let i = 0; i < Constants.BUREAUS.length; i++) {
      const bureauName = Constants.BUREAUS[i];
      const data = Object.values(rootObject)
        .map((statement: any) =>
          sanitizeString(statement?.[bureauName]?.statement),
        )
        .filter((statement) => statement)
        .join('');
      if (data) {
        customerStatements.push({
          statement: data,
          bureau: bureauName,
          reportId,
        });
      }
    }
    return customerStatements;
  },

  getCreditScore: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedCreditScore[] => {
    const creditScores: ValidatedCreditScore[] = [];
    for (let i = 0; i < Constants.BUREAUS.length; i++) {
      const bureauName = Constants.BUREAUS[i];
      const creditScore = rootObject?.personal_information?.[bureauName];
      const riskFactor =
        rootObject?.personal_information?.risk_factors?.[bureauName] || '';
      if (creditScore) {
        creditScores.push({
          score: creditScore.score,
          minScore: 300,
          maxScore: 850,
          lenderRank: scoreRanks.find(({ max }) => +creditScore.score <= max)
            ?.rank,
          riskFactor,
          bureau: bureauName,
          reportId,
        });
      }
    }
    return creditScores;
  },

  getSummary: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedSummary[] => {
    const summaries: ValidatedSummary[] = [];
    for (let i = 0; i < Constants.BUREAUS.length; i++) {
      const bureauName = Constants.BUREAUS[i];
      const summaryNames = Object.keys(rootObject);
      let bureauSummary: Partial<ValidatedSummary> = {};
      for (let j = 0; j < summaryNames.length; j++) {
        const summaryName = summaryNames[j];
        const summary = rootObject[summaryName]?.[bureauName];
        if (summary) {
          bureauSummary = mergeDeepAndSum(
            {
              totalAccounts: Number(summary.count) || 0,
              openAccounts: Number(summary.open) || 0,
              closedAccounts: Number(summary.closed) || 0,
              delinquentAccounts: Number(summary.delinquent) || 0,
              derogatoryAccounts: Number(summary.derogatory) || 0,
              collection: Number(summary.collection) || 0,
              balance: sanitizeAndConvertDollar(summary.balance) || 0,
              payments: sanitizeAndConvertDollar(summary.payments) || 0,
              publicRecords: Number(summary.public_record) || 0,
              inquiries: Number(summary.inquiry) || 0,
            },
            bureauSummary,
          );
        }
      }
      summaries.push({ ...bureauSummary, bureau: bureauName, reportId });
    }
    return summaries;
  },

  getAccount: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedAccount[] => {
    const accounts: ValidatedAccount[] = [];
    const accountCategories = Object.keys(rootObject || {});
    for (let i = 0; i < accountCategories.length; i++) {
      const accountCategoryKey = accountCategories[i];
      const accountNames = Object.keys(rootObject[accountCategoryKey] || {});
      for (let j = 0; j < accountNames.length; j++) {
        const accountKey = accountNames[j];
        const root: any = rootObject[accountCategoryKey]?.[accountKey];
        for (let k = 0; k < Constants.BUREAUS.length; k++) {
          const bureauName = Constants.BUREAUS[k];
          const account = root?.[bureauName];
          if (account?.account_holder) {
            const paymentHistory = root.past_24_months
              ?.map((payment: any) => {
                let status = payment[bureauName.toLowerCase()] || '';
                status = accountHistoryStatus[status];
                return {
                  month: payment.month?.slice(0, 3)?.toUpperCase() || null,
                  year: Number(payment.year.slice(-2)) || null,
                  status: status?.toUpperCase() || '',
                };
              })
              .slice(0, 24);
            accounts.push({
              balance: sanitizeAndConvertDollar(account.account_balance),
              bureauCode: account.bureau_code,
              comments: account.comments,
              creditLimit: sanitizeAndConvertDollar(account.limit),
              creditor: account['account_#'],
              creditorId: `${accountCategoryKey}_${accountKey}`,
              dateOpened: sanitizeAndRestructureDate(account.date_opened),
              highCredit: sanitizeAndConvertDollar(account.high_balance),
              lastActive: sanitizeAndRestructureDate(account.last_active),
              lastPayment: sanitizeAndRestructureDate(account.date_last_active),
              lastReported: sanitizeAndRestructureDate(account.last_reported),
              monthlyPayment: sanitizeAndConvertDollar(account.monthly_payment),
              number: account?.account_holder
                ?.replace('-', '')
                .replace(/X/g, '*'),
              pastDue: sanitizeAndConvertDollar(account.amount_past_due),
              paymentHistory,
              paymentStatus: account.payment_status,
              status: account.account_condition,
              termMonths: Number(account['no._of_months_(terms)']) || null,
              type: account.account_type,
              typeDetail: account.account_type___detail,
              remarks: getAccountRemarks(paymentHistory),
              bureau: bureauName,
              reportId,
            });
          }
        }
      }
    }
    return accounts;
  },

  getInquiries: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedInquiry[] => {
    const inquiries: ValidatedInquiry[] = [];

    Object.values(rootObject).forEach((inquiryData: any) => {
      Object.entries(inquiryData).forEach(
        ([bureau, inquiry]: [string, any]) => {
          if (inquiry.creditor_name)
            inquiries.push({
              creditor: inquiry.creditor_name?.trim() || '',
              type: inquiry.creditor_type?.trim() || '',
              date: sanitizeAndRestructureDate(inquiry.inquiry_date),
              bureau: bureau.trim(),
              reportId,
            });
        },
      );
    });

    return inquiries;
  },

  getCreditorContacts: (
    rootObject: {
      [key: string]: any;
    },
    reportId: string,
  ): ValidatedCreditor[] => {
    const inquiries: ValidatedCreditor[] = [];

    Object.values(rootObject).forEach((creditorData: any) => {
      Object.entries(creditorData).forEach(
        ([_bureau, creditor]: [string, any]) => {
          if (creditor.creditor_name)
            inquiries.push({
              name: creditor.creditor_name?.trim() || '',
              address: creditor.creditor_address?.trim() || '',
              phone: creditor.creditor_phone?.trim() || '',
              reportId,
            });
        },
      );
    });

    return inquiries;
  },
};

export const alertsGenerator = {
  getCreditScoreAlerts: (
    currentCreditScoreList: CreditScore[],
    previousCreditScoreList: CreditScore[],
  ) => {
    const creditScoresAlerts: any[] = [];
    for (let index = 0; index < Constants.BUREAUS.length; index++) {
      const bureau = Constants.BUREAUS[index];
      const currentCreditScore = currentCreditScoreList.find(
        (creditScore) => creditScore.bureau === bureau,
      );
      const previousCreditScore = previousCreditScoreList.find(
        (creditScore) => creditScore.bureau === bureau,
      );
      if (!currentCreditScore && previousCreditScore) {
        creditScoresAlerts.push({
          bureau,
          alertType: 'SCORE',
          action: 'REMOVED',
          message: `Your ${bureau} score is removed`,
          meta: {
            creditScore: previousCreditScore,
          },
        });
      } else if (currentCreditScore && !previousCreditScore) {
        creditScoresAlerts.push({
          bureau,
          alertType: 'SCORE',
          action: 'ADDED',
          message: `Your ${bureau} score is added`,
          meta: {
            creditScore: currentCreditScore,
          },
        });
      } else if (currentCreditScore && previousCreditScore) {
        const difference =
          (currentCreditScore?.score || 0) - (previousCreditScore?.score || 0);
        if (difference) {
          creditScoresAlerts.push({
            bureau,
            alertType: 'SCORE',
            action: 'CHANGED',
            message: `Your ${bureau} score is ${difference > 0 ? 'up' : 'down'} ${Math.abs(difference)} points`,
            meta: {
              parameter: 'SCORE',
              type: difference > 0 ? 'UP' : 'DOWN',
              difference: Math.abs(difference),
              creditScore: currentCreditScore,
            },
          });
        }
      }
    }
    return creditScoresAlerts;
  },
  getPersonalInformationAlerts: (
    currentPersonalInformationList: PersonalInformation[],
    previousPersonalInformationList: PersonalInformation[],
  ) => {
    const personalInformationAlerts: any[] = [];
    for (let index = 0; index < Constants.BUREAUS.length; index++) {
      const bureau = Constants.BUREAUS[index];
      const currentPersonalInformation = currentPersonalInformationList.find(
        (personalInformation) => personalInformation.bureau === bureau,
      );
      const previousPersonalInformation = previousPersonalInformationList.find(
        (personalInformation) => personalInformation.bureau === bureau,
      );
      if (!currentPersonalInformation && previousPersonalInformation) {
        personalInformationAlerts.push({
          bureau,
          alertType: 'PERSONAL_INFORMATION',
          action: 'REMOVED',
          message: `Your personal information is removed from ${bureau}`,
          meta: {
            personalInformation: previousPersonalInformation,
          },
        });
      } else if (currentPersonalInformation && !previousPersonalInformation) {
        personalInformationAlerts.push({
          bureau,
          alertType: 'PERSONAL_INFORMATION',
          action: 'ADDED',
          message: `Your personal information is added to ${bureau}`,
          meta: {
            personalInformation: currentPersonalInformation,
          },
        });
      } else if (currentPersonalInformation && previousPersonalInformation) {
        const currentAddresses = [
          ...(currentPersonalInformation.currentAddresses || []),
          ...(currentPersonalInformation.previousAddresses || []),
        ];
        const previousAddresses = [
          ...(previousPersonalInformation.currentAddresses || []),
          ...(previousPersonalInformation.previousAddresses || []),
        ];

        const addressAdded = currentAddresses
          .filter((address) => previousAddresses.indexOf(address) === -1)
          .map((address) => ({
            bureau,
            alertType: 'PERSONAL_INFORMATION',
            action: 'CHANGED',
            message: `A new address has been reported in connection with your credit file from ${bureau}`,
            meta: {
              parameter: 'ADDRESS',
              type: 'ADDED',
              address,
            },
          }));
        const addressRemoved = previousAddresses
          .filter((address) => currentAddresses.indexOf(address) === -1)
          .map((address) => ({
            bureau,
            alertType: 'PERSONAL_INFORMATION',
            action: 'CHANGED',
            message: `An address has been removed in connection with your credit file from ${bureau}`,
            meta: {
              parameter: 'ADDRESS',
              type: 'REMOVED',
              address,
            },
          }));
        personalInformationAlerts.push(...addressAdded, ...addressRemoved);
      }
    }
    return personalInformationAlerts;
  },

  getAccountAlerts: (
    currentAccountList: Account[],
    previousAccountList: Account[],
  ) => {
    const accountAlerts: any[] = [];
    for (let index = 0; index < Constants.BUREAUS.length; index++) {
      const bureau = Constants.BUREAUS[index];
      const currentAccounts: Account[] = currentAccountList.filter(
        (account) => account.bureau === bureau && account.number,
      );
      const previousAccounts: Account[] = previousAccountList.filter(
        (account) => account.bureau === bureau && account.number,
      );
      const accountsAdded = currentAccounts
        .filter(
          (account: Account) =>
            previousAccounts.findIndex((_account: Account) =>
              isAccountSame(_account.number || '', account.number || ''),
            ) === -1,
        )
        .map((account) => ({
          bureau,
          alertType: 'ACCOUNT',
          action: 'ADDED',
          message: `A new ${account.creditor} account starting with ${account.number} has been reported in connection with your credit file from ${bureau}`,
          meta: {
            account,
          },
        }));
      accountAlerts.push(...accountsAdded);

      const accountsRemoved = previousAccounts
        .filter(
          (account: Account) =>
            currentAccounts.findIndex((_account: Account) =>
              isAccountSame(_account.number || '', account.number || ''),
            ) === -1,
        )
        .map((account) => ({
          bureau,
          alertType: 'ACCOUNT',
          action: 'REMOVED',
          message: `An ${account.creditor} starting with ${account.number} has been removed been removed in connection with your credit file from ${bureau}`,
          meta: {
            account,
          },
        }));
      accountAlerts.push(...accountsRemoved);

      const accountsModified = currentAccounts
        .filter(
          (account: Account) =>
            previousAccounts.findIndex((_account: Account) =>
              isAccountSame(_account.number || '', account.number || ''),
            ) !== -1,
        )
        .map((currentAccount: Account) => ({
          currentAccount,
          previousAccount: previousAccounts.find((_account: Account) =>
            isAccountSame(_account.number || '', currentAccount.number || ''),
          ),
        }));

      accountsModified.forEach(
        (accounts: { currentAccount: Account; previousAccount?: Account }) => {
          if (
            accounts.currentAccount.comments !==
            accounts.previousAccount?.comments
          ) {
            accountAlerts.push({
              bureau,
              alertType: 'ACCOUNT',
              action: 'CHANGED',
              message: `A new comment has been reported by ${bureau} for one of your ${accounts.currentAccount.creditor} account starting with ${accounts.currentAccount.number}`,
              meta: {
                parameter: 'COMMENT',
                type: 'MODIFIED',
                account: accounts.currentAccount,
              },
            });
          }
          if (
            accounts.currentAccount.status !== accounts.previousAccount?.status
          ) {
            accountAlerts.push({
              bureau,
              alertType: 'ACCOUNT',
              action: 'CHANGED',
              message: `Account status has been changed by ${bureau} for one of your ${accounts.currentAccount.creditor} account starting with ${accounts.currentAccount.number}`,
              meta: {
                parameter: 'STATUS',
                type: 'MODIFIED',
                account: accounts.currentAccount,
              },
            });
          }
        },
      );
    }
    return accountAlerts;
  },
};
