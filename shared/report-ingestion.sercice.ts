import type { Account, ValidatedAccount } from '../src/account/account.types';
import type {
  CreditScore,
  ValidatedCreditScore,
} from '../src/credit-score/creditScore.types';
import type {
  Creditor,
  ValidatedCreditor,
} from '../src/creditor/creditor.types';
import type {
  CustomerStatement,
  ValidatedCustomerStatement,
} from '../src/customer-statement/customerStatement.types';
import type { Inquiry, ValidatedInquiry } from '../src/inquiry/inquiry.types';
import type {
  PersonalInformation,
  ValidatedPersonalInformation,
} from '../src/personal-information/personalInformation.types';
import type { Report, ValidatedReport } from '../src/report/report.types';
import type { Summary, ValidatedSummary } from '../src/summary/summary.types';

const creditScoreRanges = [
  { max: 579, rank: 'Poor' },
  { max: 669, rank: 'Unfavorable' },
  { max: 739, rank: 'Fair' },
  { max: 799, rank: 'Good' },
  { max: 850, rank: 'Excellent' },
];

const scoreFactorsData = [
  {
    type: 'Negative',
    code: '04',
    summary:
      'The balances on your accounts are too high compared to loan amounts',
    details:
      'The balances on your accounts are high compared to the original loan amounts, lowering your score.',
    recommendation:
      'Paying down the balances on your accounts will benefit your score.',
  },
  {
    type: 'Negative',
    code: '05',
    summary: 'Too many of the delinquencies on your accounts are recent',
    details:
      'A delinquency is a payment that was made 30 or more days late.  Too many late payments occurred recently on some of your accounts.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '06',
    summary: 'You have too many accounts that were opened recently',
    details:
      'Because too many of your accounts were opened recently, the history on those new accounts is not long enough to provide sufficient payment and account history to demonstrate responsible behavior on those accounts.  In addition, having multiple accounts that are relatively new is seen as a higher risk because of the possibility of becoming overextended, which can then lead to late payments or defaulting on the account.',
    recommendation:
      'Use your existing credit responsibly and make your payments on time. Your credit score will benefit as you make payments on time and manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs and avoid applying for more credit than you need.',
  },
  {
    type: 'Negative',
    code: '07',
    summary: 'You have too many delinquent or derogatory accounts',
    details:
      'You have had too many accounts with payments that are at least 30 days late and/or on which a lender has reported a derogatory status.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '08',
    summary:
      'You have either very few loans or too many loans with recent delinquencies',
    details:
      'You have had too many accounts with late payments or do not have enough loans to provide sufficient information about your credit behaviors. Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '09',
    summary:
      'The worst payment status on your accounts is delinquent or derogatory',
    details:
      'Your credit file is showing an account with a payment that was at least 30 days late and/or on which a lender has reported a derogatory status.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '10',
    summary:
      'You have either very few loans or too many loans with delinquencies',
    details:
      'You have had too many accounts with late payments or do not have enough loans to provide sufficient information about your credit behaviors. Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '11',
    summary:
      'The total of your delinquent or derogatory account balances is too high',
    details:
      "The total of the balances is high on your accounts with late payments or on which a lender has reported the account derogatory. Late payments are a proven indicator of risk.  When credit line balances approach credit limits, risk is further increased because you don't have much credit available should it be needed, creating a greater chance of becoming overextended.",
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.  Whenever possible, pay down balances on your accounts.  Over time these actions will benefit your score.',
  },
  {
    type: 'Negative',
    code: '12',
    summary: 'The date that you opened your oldest account is too recent',
    details:
      'Your oldest account is still too recent.  A credit file containing older accounts will have a positive impact on your credit score because it demonstrates that you are experienced managing credit.',
    recommendation:
      "Don't open more accounts than you actually need.  Research shows that new accounts indicate greater risk.  Your score will benefit as your accounts get older.",
  },
  {
    type: 'Negative',
    code: '13',
    summary: 'Your most recently opened account is too new',
    details:
      'The account that you opened most recently is still too new.  A credit file containing older accounts will have a positive impact on your credit score because it demonstrates that you are experienced managing credit.',
    recommendation:
      "Don't open more accounts than you actually need.  Research shows that new accounts indicate greater risk, especially if overall account history isn't long.  Your score will benefit as your accounts get older.",
  },
  {
    type: 'Negative',
    code: '14',
    summary: 'Lack of sufficient credit history',
    details:
      'Your credit file does not contain enough information about your use of credit.  A credit file with older accounts and/or more accounts reflects more experience with handling credit and can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '15',
    summary:
      'Newest delinquent or derogatory payment status on your accounts is too recent',
    details:
      'You have an account that had a late payment or on which a lender has reported a derogatory status.  Your credit file shows that this event occurred too recently.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Negative',
    code: '16',
    summary: 'The total of all balances on your open accounts is too high',
    details:
      "The total that you owe on all your accounts is high.  Maintaining high balances has proven to be risky behavior because you don't have much credit available should it be needed, creating a greater chance of becoming overextended.  People with the highest credit scores keep their account balances low.",
    recommendation:
      'Whenever possible, pay down balances on your accounts.  Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '17',
    summary:
      'Balances on previously delinquent accounts are too high compared to loan amounts',
    details:
      "You've been late on at least one payment in the past, and the balances on the accounts that had late payments are high compared to the original loan amount or the credit limit on a revolving account.  Late payments are a proven indicator of risk.  When balances are close to the original loan amount or approach credit limits, risk is further increased because you don't have much credit available should it be needed, creating a greater chance of becoming overextended.  People with the best scores have no late payments and keep their balances low.",
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.  Whenever possible, pay down balances on your accounts.  Over time these actions will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '18',
    summary:
      'Total of balances on accounts never late is too high compared to loan amounts',
    details:
      "You have some accounts in your credit file with balances that are high compared to the original loan amount or the limit on a revolving account.  The good news is that you've never been late on these accounts.  Maintaining high balances has proven to be risky behavior because you don't have much credit available should it be needed, creating a greater chance of becoming overextended.  People with the highest credit scores keep their account balances low.",
    recommendation:
      'Whenever possible, pay down balances on your accounts.  Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '21',
    summary: 'No open accounts in your credit file',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Because you have no open accounts, your credit file does not contain enough information about your use of credit.  A mix of different types of open and active credit accounts can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '22',
    summary: 'No recently reported account information',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Because you have no accounts where a lender has reported recent activity, your credit file does not contain enough information about your use of credit.  A mix of different types of open and active credit accounts with can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '23',
    summary: 'Lack of sufficient relevant account information',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not have enough credit behavior information about your loans.  A mix of different types of open and active credit accounts can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '29',
    summary:
      'Too many of your open bankcard or revolving accounts have a balance',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  Carrying a balance on too many bankcards and revolving accounts is an indicator of increased risk.  People who carry balances on multiple bankcards or revolving accounts have reduced available credit to use if needed, creating a greater chance of becoming overextended.',
    recommendation:
      'Pay down your existing balances, and then pay your balance in full each month as often as possible.',
  },
  {
    type: 'Negative',
    code: '30',
    summary:
      'Too few of your bankcard or other revolving accounts have high limits',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  Having too few accounts with high credit limits is an indicator that you lack available credit.  Having higher limits gives you access to credit without seeking new loans or becoming overextended _ which are triggers for higher risk.',
    recommendation:
      'Use credit responsibly and always make payments on time with your existing accounts.  After a period of successfully managing your accounts, you can seek increases to your credit limit.',
  },
  {
    type: 'Negative',
    code: '31',
    summary:
      'Too many bankcard or other revolving accounts were opened recently',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  Opening multiple bankcards or other revolving accounts in a relatively short period of time is a proven indicator of increased risk because the history on those new accounts is not long enough to provide sufficient payment and account information to demonstrate responsible behavior on those accounts.  In addition, having multiple accounts that are relatively new is seen as a higher risk because of the possibility of becoming overextended, which can then lead to late payments or defaulting on the account.',
    recommendation:
      'Use your existing credit responsibly and make your payments on time. Your credit score will benefit as you make payments on time and manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs so you can avoid applying for more credit than you need.',
  },
  {
    type: 'Negative',
    code: '32',
    summary:
      'Balances on bankcard or revolving accounts too high compared to credit limits',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  You have bankcard or revolving accounts in your credit file with balances that are high compared to the credit limit on the account, which is a proven indicator of increased risk.',
    recommendation:
      'Pay down balances on your accounts and keep them below 30% of the total credit limit on that account.  Over time this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '33',
    summary:
      'Your worst bankcard or revolving account status is delinquent or derogatory',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  Your credit file is showing a bankcard or revolving account with a payment that was at least 30 days late and/or an account on which a lender has reported a derogatory status.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.  Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '34',
    summary:
      'Total of all balances on bankcard or revolving accounts is too high',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The total combined amount you owe on all of your bankcards and revolving accounts is high, a sign of increased risk. People who carry balances on multiple bankcards or other revolving accounts have reduced available credit to use if needed, creating a greater chance of becoming overextended.',
    recommendation:
      'Pay down the balances on your accounts. Ideally, the balance on any revolving account should be 30% or less of the total credit limit on that account.',
  },
  {
    type: 'Negative',
    code: '35',
    summary: 'Your highest bankcard or revolving account balance is too high',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  You have a bankcard or revolving account in your credit file with a high balance, a sign of increased risk. People who carry balances on bankcards or other revolving accounts have reduced available credit to use if needed, creating a greater chance of becoming overextended.',
    recommendation:
      'Pay down the balances on your accounts. Ideally, the balance on any revolving account should be 30% or less of the total credit limit on that account.',
  },
  {
    type: 'Negative',
    code: '36',
    summary:
      'Your largest credit limit on open bankcard or revolving accounts is too low',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The largest credit limit among all the open bankcard or revolving accounts in your credit file is low.  Having higher limits gives you access to credit without seeking new loans or becoming overextended _ which are triggers for higher risk.',
    recommendation:
      'Use credit responsibly and always make payments on time with your existing accounts.  After a period of successfully managing your accounts, you can seek increases to your credit limit.',
  },
  {
    type: 'Negative',
    code: '39',
    summary:
      'Available credit on your open bankcard or revolving accounts is too low',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The amount of credit you have available to use on your open bankcards or revolving accounts is low.  Having higher limits gives you access to credit without seeking new loans or becoming overextended _ which are triggers for higher risk.',
    recommendation:
      'Use credit responsibly and always make payments on time with your existing accounts.  After a period of successfully managing your accounts, you can seek increases to your credit limit.',
  },
  {
    type: 'Negative',
    code: '40',
    summary:
      'The date you opened your oldest bankcard or revolving account is too recent',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  Your oldest bankcard or revolving account is still too new.  A credit file containing older accounts will have a positive impact on your credit score because it demonstrates that you are experienced managing credit.',
    recommendation:
      "Don't open more accounts than you actually need.  Research shows that new accounts indicate greater risk.  Your score will benefit as your accounts get older.",
  },
  {
    type: 'Negative',
    code: '42',
    summary:
      'The date you opened your newest bankcard or revolving account is too recent',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The bankcard or revolving account that you opened most recently is still too new.  A credit file containing older accounts will have a positive impact on your credit score because it demonstrates that you are experienced managing credit.',
    recommendation:
      "Don't open more accounts than you actually need.  Research shows that new accounts indicate greater risk, especially if overall account history isn't long.  Your score will benefit as your accounts get older.",
  },
  {
    type: 'Negative',
    code: '43',
    summary:
      'Lack of sufficient credit history on bankcard or revolving accounts',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  Your credit file does not contain enough information about your use of bankcards or revolving accounts.  A credit file with older accounts and/or more accounts reflects more experience with handling credit and can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '44',
    summary:
      'Too many bankcard or revolving accounts with delinquent or derogatory status',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  You have had too many bankcard or revolving accounts with payments that are at least 30 days late and/or on which a lender has reported a derogatory status.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '45',
    summary:
      'Total balances too high on delinquent/derogatory bankcard or revolving accounts',
    details:
      "Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The total of the balances is high on your bankcard or revolving accounts with late payments or on which a lender has reported a derogatory.  Late payments are a proven indicator of risk.  When credit line balances approach credit limits, risk is further increased because you don't have much credit available should it be needed, creating a greater chance of becoming overextended.",
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.  Whenever possible, pay down balances on your accounts.  Over time these actions will benefit your score.',
  },
  {
    type: 'Negative',
    code: '47',
    summary: 'No open bankcard or revolving accounts in your credit file',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.   The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Because you have no open bankcards or revolving accounts, your credit file does not contain enough information about your use of credit.  A mix of different types of open and active credit accounts, including bankcards and other revolving accounts, can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '48',
    summary: 'No bankcard or revolving recently reported account information',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Because you have no bankcard or revolving accounts where a lender has reported recent activity, your credit file does not contain enough information about your use of this kind of credit.  A mix of different types of open and active credit accounts, including bankcards and other revolving accounts, can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '49',
    summary:
      'Lack of sufficient relevant bankcard or revolving account information',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not have enough credit behavior information about your bankcard or revolving accounts. A mix of different types of open and active credit accounts, including bankcard and other revolving accounts, can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '53',
    summary:
      'The worst status on your real estate accounts is delinquent or derogatory',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  Your credit file is showing a real estate account with a payment that was at least 30 days late and/or on which a lender has reported a derogatory status.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '54',
    summary:
      'The amount of balance paid down on your open real estate accounts is too low',
    details:
      "A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  The amount that has been paid down on your open real estate accounts is low.  People who haven't paid down much of their mortgage or other real estate loans are higher credit risks than people who have.",
    recommendation:
      'As monthly real estate payments are made, a portion of the outstanding principal balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your real estate accounts.  Over time this will also have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '55',
    summary:
      'Open real estate account balances are too high compared to their loan amounts',
    details:
      "A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  The outstanding balances on open real estate accounts remain high compared to the original loan amounts.  People who haven't paid down much of their mortgage or other real estate loans are higher credit risks than people who have.",
    recommendation:
      'As monthly real estate payments are made, a portion of the outstanding principal balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your real estate accounts.  Over time this will also have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '57',
    summary:
      'Too many real estate accounts with delinquent or derogatory payment status',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  You have had too many real estate accounts with payments that are at least 30 days late and/or on which a lender has reported a derogatory status. Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying all bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '58',
    summary:
      'The total of all balances on your open real estate accounts is too high',
    details:
      "A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  The total that you owe on all of your open real estate accounts is high.  Maintaining high balances has proven to be risky behavior because you don't have much credit available should it be needed, creating a greater chance of becoming overextended.  People with the highest credit scores keep their account balances low.",
    recommendation:
      'As monthly real estate payments are made, a portion of the outstanding principal balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your real estate accounts.  Over time this will also have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '61',
    summary: 'No open real estate accounts in your credit file',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  A mix of different types of open and active credit accounts, including real estate accounts, can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '62',
    summary: 'No recently reported real estate account information',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Because you have no real estate accounts where a lender has reported recent activity, your credit file does not contain enough information about your use of credit.  A mix of different types of open and active credit accounts with can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '63',
    summary: 'Lack of sufficient relevant real estate account information',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not contain enough credit behavior information about your real estate accounts.  A mix of different types of open and active credit accounts, including real estate loans, can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '64',
    summary: 'No open first mortgage accounts in your credit file',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  A mix of different types of open and active credit accounts, including first mortgage accounts, can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '65',
    summary: 'Lack of sufficient relevant first mortgage account information',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not contain enough credit behavior information about your first mortgage accounts.  A mix of different types of open and active credit accounts, including first mortgage loans, can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '66',
    summary:
      'Your open auto account balances are too high compared to their loan amounts',
    details:
      'You have auto loans in your credit file with balances that are high compared to the original loan amounts on the account, which is a proven indicator of increased risk.',
    recommendation:
      'As monthly car payments are made, a portion of the outstanding principal balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your auto loan accounts.  Over time this will also have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '68',
    summary: 'No open auto accounts in your credit file',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  A mix of different types of open and active credit accounts, including auto loans, can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '69',
    summary: 'Lack of sufficient relevant auto  account information',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not contain enough credit behavior information about your auto loans.  A mix of different types of open and active credit accounts, including auto loans, can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '71',
    summary:
      'You have either very few installment loans or too many with delinquencies',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  You have had too many installment accounts with late payments or do not have enough installment loans to provide sufficient information about your credit behaviors.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '72',
    summary:
      'Too many installment accounts with a delinquent or derogatory payment status',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  You have had too many installment accounts that are at least 30 days late and/or on which a lender has reported a derogatory status.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying all bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '73',
    summary:
      'The worst status on your installment accounts is delinquent or derogatory',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  Your credit file is showing an installment account with a payment that was at least 30 days late and/or on which a lender has reported a derogatory status.    Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.  Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '74',
    summary:
      'The balance amount paid down on your open installment accounts is too low',
    details:
      "An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  The amount that has been paid down on your open installment accounts is low.  People who haven't paid down much of their installment account loan balances are higher credit risks than people who have.",
    recommendation:
      'As monthly installment account payments are made, a portion of the outstanding principal balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your accounts.  Over time this will also have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '75',
    summary: 'The installment account that you opened most recently is too new',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  The installment account that you opened most recently is still too new.  A credit file containing older accounts will have a positive impact on your credit score because it demonstrates that you are experienced managing credit.',
    recommendation:
      "Don't open more accounts than you actually need.  Research shows that new accounts indicate greater risk, especially if overall account history isn't long.  Your score will benefit as your accounts get older.",
  },
  {
    type: 'Negative',
    code: '76',
    summary: 'You have insufficient credit history on installment loans',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  Your credit file does not contain enough information about your use of installment loans.  A credit file with older accounts and/or more accounts reflects more experience with handling credit and can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '77',
    summary:
      'Newest delinquent or derogatory status on installment accounts is too recent',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  You have an installment account that had a late payment or on which a lender has reported a derogatory status.  Your credit file shows that this event occurred too recently.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Negative',
    code: '78',
    summary:
      'Balances on installment accounts are too high compared to their loan amounts',
    details:
      "An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  The outstanding balances on open installment accounts remain high compared to the original loan amounts.  People who haven't paid down much of the original amount on installment loans are higher credit risks than people who have.",
    recommendation:
      'As monthly payments are made, a portion of the outstanding principal balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your installment loan accounts.  Over time this will also have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '79',
    summary:
      'Too many of the delinquencies on your installment accounts are recent',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  A delinquency is a payment that was made 30 or more days late. Too many late payments occurred recently on your installment accounts.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '81',
    summary: 'No open installment accounts in your credit file',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  A mix of different types of open and active credit accounts, including installment accounts, can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '83',
    summary: 'Lack of sufficient relevant installment account information',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not contain enough information about your installment accounts.  A mix of different types of open and active credit accounts, including installment accounts, can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '84',
    summary:
      'The number of inquiries was also a factor, but effect was not significant',
    details:
      'If a lender runs a credit check when you apply for credit, an inquiry is reported to the credit bureaus.  This can lower your score a small amount, in this case the drop was not significant.  The VantageScore credit score model takes rate shopping, e.g., for a mortgage or car loan, into consideration.  All inquiries for mortgages, auto loans and major credit cards that appear in your credit file within a 14-day window are interpreted as a single inquiry.  Another time inquiries never count against your score is when you check your own credit or obtain your own credit score.',
    recommendation:
      'Apply for credit only when you need it. If you are approved for credit, the small score drop from making an inquiry will disappear within a short time and the score will quickly benefit if you make on-time payments and manage your new account in a responsible fashion.',
  },
  {
    type: 'Negative',
    code: '85',
    summary: 'You have too many inquiries on your credit report.',
    details:
      'If a lender runs a credit check when you apply for credit, an inquiry is reported to the credit bureaus.  This can lower your score a small amount, typically by 10 to 20 points.  The VantageScore credit score model takes rate shopping, e.g., for a mortgage or car loan, into consideration.  All inquiries for mortgages, auto loans and major credit cards that appear in your credit file within a 14-day window are interpreted as a single inquiry.  Another time inquiries never count against your score is when you check your own credit or obtain your own credit score.',
    recommendation:
      'Apply for credit only when you need it. If you are approved for credit, the small score drop from making an inquiry will disappear within a short time and the score will quickly benefit if you make on-time payments and manage your new account in a responsible fashion.',
  },
  {
    type: 'Negative',
    code: '86',
    summary: 'Your credit report contains too many derogatory public records',
    details:
      'Public records include information filed or recorded by local, state, federal or other government agencies that is available to the general public. The types of public records that can affect your credit score include legal judgments against you, or tax liens levied by a government authority.  Public records can have a significant negative impact on your credit score.',
    recommendation:
      'Pay all bills on-time and satisfy all judgments.  The impact that negative items such as public records have on your credit score will diminish over time.',
  },
  {
    type: 'Negative',
    code: '87',
    summary: 'Your credit report contains too many unsatisfied public records',
    details:
      'Public records include information filed or recorded by local, state, federal or other government agencies that is available to the general public. The types of public records that can affect your credit score include legal judgments against you, or tax liens levied by a government authority.  Your credit file contains public records that remain unpaid.  All public records can have a significant negative impact on your credit score.',
    recommendation:
      'Pay all bills on-time and satisfy all judgments.  The impact that negative items such as public records have on your credit score will diminish over time.',
  },
  {
    type: 'Negative',
    code: '88',
    summary:
      'One or more derogatory public records in your credit file is too recent',
    details:
      'Public records include information filed or recorded by local, state, federal or other government agencies that is available to the general public. The types of public records that can affect your credit score include legal judgments against you, or tax liens levied by a government authority.  Your credit file contains public records that are too recent.  All public records can have a significant negative impact on your credit score.',
    recommendation:
      'Pay all bills on-time and satisfy all judgments.  The impact that negative items such as public records have on your credit score will diminish over time.',
  },
  {
    type: 'Negative',
    code: '90',
    summary: 'Too few discharged bankruptcies',
    details:
      'You have a bankruptcy on your credit report that has not been discharged.',
    recommendation:
      'Complete your bankruptcy plan to have your debts discharged.Â¾ The impact on your credit score from the bankruptcy will diminish over time.',
  },
  {
    type: 'Negative',
    code: '93',
    summary:
      'The worst status on your student loan accounts is delinquent or derogatory',
    details:
      'Your credit file is showing a student loan with a payment that was at least 30 days late and/or on which a lender has reported a derogatory status.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    recommendation:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.  Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '94',
    summary:
      'The balance amount paid down on your open student loan accounts is too low',
    details:
      "The amount that has been paid down on your open student loan accounts is low.  People who haven't paid down much of their student loan account balances are higher credit risks than people who have.",
    recommendation:
      'As monthly student loan account payments are made, a portion of the outstanding balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your accounts.  Over time, this will also have a positive impact on your score.',
  },
  {
    type: 'Negative',
    code: '95',
    summary: 'You have too many collection agency accounts that are unpaid',
    details:
      'Some collection agencies report account information to credit bureaus just like lenders do.  Your credit file has too many accounts that have been sent to a collection agency and remain unpaid.  Unpaid collection accounts in your file can have a significant negative impact on your credit score.',
    recommendation:
      'Satisfy all collection accounts and pay all other accounts on time each month.  The impact that negative items such as collections accounts have on your credit score will diminish over time.',
  },
  {
    type: 'Negative',
    code: '96',
    summary: 'The total you owe on collection agency accounts is high',
    details:
      'Some collection agencies report account information to credit bureaus just like lenders do.  Your credit file indicates the amount of money you owe to collection agencies is high.  Unpaid collection accounts in your file can have a significant negative impact on your credit score.',
    recommendation:
      'Satisfy all collection accounts and pay all other accounts on time each month.  The impact that negative items such as collections accounts have on your credit score will diminish over time.',
  },
  {
    type: 'Negative',
    code: '97',
    summary: 'You have too few credit accounts',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not have enough credit behavior information about your loans.  A mix of different types of open and active credit accounts can have a positive impact on your credit score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Negative',
    code: '98',
    summary: 'There is a bankruptcy on your credit report',
    details:
      'Bankruptcy is a proven indicator of risk with future payments and causes a significant drop to your credit score over an extended period of time.',
    recommendation:
      'Make all future payments on time.  The impact on your credit score from the bankruptcy will diminish over time.',
  },
  {
    type: 'Positive',
    code: 'P04',
    summary:
      'The balances on your accounts are not too high compared to loan limits',
    details:
      'Your balances are not too high compared to the loan amounts, which causes your score to improve.',
    recommendation:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    type: 'Positive',
    code: 'P05',
    summary: 'There are no or only a few recent delinquencies on your accounts',
    details:
      'A delinquency is a payment that was made 30 or more days late. You have had no or very few delinquencies recently which has caused your score to improve.',
    recommendation:
      'Keep paying bills on time every month since it is important for maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Positive',
    code: 'P06',
    summary: 'You have few or no accounts that were opened recently',
    details:
      'None or only a few of your accounts were recently opened. As a result, your history of credit management performance is enough to demonstrate responsible behavior.',
    recommendation:
      'Keep using your existing credit responsibly and make your payments on time. Your credit score will benefit as you make payments on time and manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs and avoid applying for more credit than you need.',
  },
  {
    type: 'Positive',
    code: 'P07',
    summary: 'You have either no or few delinquent or derogatory accounts',
    details:
      'Paying your bills on time improves your score. You have paid all or nearly all of your bills on time.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P08',
    summary: 'One or more of your accounts were paid on time in recent months',
    details:
      'Paying your bills on time improves your score. Recently at least one of your accounts was paid on time.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P09',
    summary:
      'None of your accounts have a severe delinquency or a derogatory status',
    details:
      'Paying your bills on time improves your score. You have paid all your accounts on time or no more than 30 days late.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P10',
    summary: 'One or more of your accounts have been paid on time',
    details:
      'Paying your bills on time improves your score. At least one of your accounts has no late payments.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P11',
    summary:
      'You have few or no accounts with delinquent or derogatory balances',
    details:
      'Paying your bills on time improves your score. At most, only a small amount of your balances is currently late.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P12',
    summary: 'The date that you opened your oldest account is not too recent',
    details:
      'Your oldest account was not opened too recently. As a result, your history of credit management is enough to demonstrate responsible behavior which has improved your score.',
    recommendation:
      "Don't open more accounts than you actually need. Research shows that new accounts indicate greater risk. Your score will benefit as your accounts get older.",
  },
  {
    type: 'Positive',
    code: 'P13',
    summary: 'Your most recently opened account is not too new',
    details:
      'Your newest account was not opened too recently. As a result, your history of credit management is enough to demonstrate responsible behavior which has improved your score.',
    recommendation:
      "Don't open more accounts than you actually need. Research shows that new accounts indicate greater risk. Your score will benefit as your accounts get older.",
  },
  {
    type: 'Positive',
    code: 'P14',
    summary:
      'Your credit file contains enough information about your use of credit',
    details:
      'A credit file with sufficient accounts and credit history reflects more experience in handling credit. More experience can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P15',
    summary:
      'None of your accounts have a recent delinquency or a derogatory status',
    details:
      'A delinquency or derogatory is a payment that was made at least 30 or more days late. Recently you have paid all of your accounts on time which has caused your score to improve.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P16',
    summary: 'The total of all balances on your open accounts is not too high',
    details:
      'The total of your balances on your open accounts, compared to the loan amounts, is not too high which has caused your score to improve.',
    recommendation:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    type: 'Positive',
    code: 'P17',
    summary:
      'Balances on prior delinquent accounts not too high compared to loan amounts',
    details:
      'Keeping low balances and paying your accounts on time can improve your score. The balances on accounts, that were previously paid late, are now low compared to the loan amount or credit limit.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P18',
    summary:
      'Total of balances on accounts never late not too high compared to loan amounts',
    details:
      'Your balances on loans that you have paid on time, compared to the loan amounts, are not too high which has caused your score to improve.',
    recommendation:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    type: 'Positive',
    code: 'P21',
    summary: 'No open accounts in your credit file',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. Because you have no open accounts, your credit file does not contain enough information about your use of credit. A mix of different types of open and active credit accounts can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P22',
    summary: 'No recently reported account information',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. Because you have no open accounts, your credit file does not contain enough information about your use of credit. A mix of different types of open and active credit accounts can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P23',
    summary: 'Lack of sufficient relevant account information',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. Because you have no open accounts, your credit file does not contain enough information about your use of credit. A mix of different types of open and active credit accounts can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P29',
    summary:
      'Few or none of your open bankcard or revolving accounts has a balance',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Keeping low balances can improve your score. The balances on your bankcard and revolving accounts are low.',
    recommendation:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    type: 'Positive',
    code: 'P30',
    summary:
      'One or more of your bankcard or revolving accounts has a high limit',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Having bankcard or revolving accounts with high credit limits indicates that you have high availability of credit, improving your score.',
    recommendation:
      'Keep using your existing credit responsibly. Your credit score will benefit as you manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs and avoid applying for more credit than you need.',
  },
  {
    type: 'Positive',
    code: 'P31',
    summary:
      'Few or none of your bankcard or revolving accounts was opened recently',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. None or only a few of your bankcard or revolving accounts were recently opened. As a result, your history of credit management is enough to demonstrate responsible behavior.',
    recommendation:
      'Keep using your existing credit responsibly and make your payments on time. Your credit score will benefit as you make payments on time and manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs and avoid applying for more credit than you need.',
  },
  {
    type: 'Positive',
    code: 'P32',
    summary:
      'Balances on bankcard or revolving accounts not too high compared to limits',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Your balances on bankcard or revolving accounts are not too high compared to the credit limit amounts, which causes your score to improve.',
    recommendation:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    type: 'Positive',
    code: 'P33',
    summary:
      'No severe delinquency/derogatory status on bankcard or revolving accounts',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Paying your bills on time improves your score. You have paid all your bankcard or revolving accounts on time or no more than 30 days late.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P34',
    summary:
      'Total of all balances on bankcard or revolving accounts is not too high',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. The total of your balances on your open bankcard or revolving accounts, compared to the credit limit amounts, is not too high which has caused your score to improve.',
    recommendation:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    type: 'Positive',
    code: 'P35',
    summary:
      'Your highest bankcard or revolving account balance is not too high',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. The highest of your balances on your open bankcard or revolving accounts is not too high which has caused your score to improve.',
    recommendation:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    type: 'Positive',
    code: 'P36',
    summary:
      'Largest credit limit on open bankcard or revolving accounts is not too low',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Having bankcard or revolving accounts with high credit limits indicates that you have high availability of credit, improving your score.',
    recommendation:
      'Keep using your existing credit responsibly. Your credit score will benefit as you manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs and avoid applying for more credit than you need.',
  },
  {
    type: 'Positive',
    code: 'P39',
    summary:
      'Available credit on open bankcard or revolving accounts is not too low',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. You have high available credit on bankcard or revolving accounts which has caused your score to improve.',
    recommendation:
      'Keep using your existing credit responsibly. Your credit score will benefit as you manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs and avoid applying for more credit than you need.',
  },
  {
    type: 'Positive',
    code: 'P40',
    summary:
      'Date your oldest bankcard or revolving account opened is not too recent',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Your oldest bankcard or revolving account was not opened too recently. As a result, your history of credit management is enough to demonstrate responsible behavior which has improved your score.',
    recommendation:
      "Don't open more accounts than you actually need. Research shows that new accounts indicate greater risk. Your score will benefit as your accounts get older.",
  },
  {
    type: 'Positive',
    code: 'P42',
    summary:
      'Date your newest bankcard or revolving account opened is not too recent',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Your newest bankcard or revolving account was not opened too recently. As a result, your history of credit management is enough to demonstrate responsible behavior which has improved your score.',
    recommendation:
      "Don't open more accounts than you actually need. Research shows that new accounts indicate greater risk. Your score will benefit as your accounts get older.",
  },
  {
    type: 'Positive',
    code: 'P43',
    summary:
      'Credit file has enough history on your use of bankcard/revolving accounts',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. A credit file with sufficient accounts and credit history, including bankcard or revolving accounts, reflects more experience in handling credit. More experience can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P44',
    summary:
      'Few or no bankcard or revolving accounts with delinquent/derogatory status',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Paying your bills on time improves your score. You have paid all your bankcard or revolving accounts on time or no more than 30 days late.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P45',
    summary:
      'Few or no bankcard/revolving accounts with delinquent/derogatory balances',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Paying your bills on time improves your score. At most, only a small amount of your bankcard or revolving balances are currently late.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P47',
    summary: 'No open bankcard or revolving accounts in your credit file',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. Because you have no open bankcard or revolving accounts, your credit file does not contain enough information about your use of credit. A mix of different types of open and active credit accounts can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P48',
    summary: 'No bankcard or revolving recently reported account information',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. Because you have no open bankcard or revolving accounts, your credit file does not contain enough information about your use of credit. A mix of different types of open and active credit accounts can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P49',
    summary:
      'Lack of sufficient relevant bankcard or revolving account information',
    details:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. Because you have no open bankcard or revolving accounts, your credit file does not contain enough information about your use of credit. A mix of different types of open and active credit accounts can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P50',
    summary: 'No open retail revolving accounts in your credit file',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including retail revolving accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P52',
    summary: 'No open home equity loans in your credit file',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including home equity accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P53',
    summary:
      'No real estate accounts with severe delinquency or derogatory status',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. Paying your bills on time improves your score. You have paid all your real estate accounts on time or no more than 30 days late.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P54',
    summary:
      'Amount of balance paid down on open real estate accounts is not too low',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. The amount that has been paid down on your open real estate accounts is high. Paying down a high amount of your real estate loans increases your score.',
    recommendation:
      'As monthly real estate payments are made, a portion of the outstanding principal balance is reduced, benefitting your score. Whenever possible, further pay down balances on your real estate accounts. Over time this will also have a positive impact on your score.',
  },
  {
    type: 'Positive',
    code: 'P55',
    summary:
      'Open real estate account balances not too high compared to loan amounts',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. Your balances on real estate accounts are not too high compared to the original loan amounts, which causes your score to improve.',
    recommendation:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    type: 'Positive',
    code: 'P57',
    summary:
      'Few or no real estate accounts with delinquent or derogatory payment status',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. Paying your bills on time improves your score. You have paid all your real estate loans on time or no more than 30 days late.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P58',
    summary:
      'The total of all balances on open real estate accounts is not too high',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. Your balances on real estate loans, compared to the original loan amounts, are not too high which has caused your score to improve.',
    recommendation:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    type: 'Positive',
    code: 'P61',
    summary: 'No open real estate accounts in your credit file',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including real estate accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P62',
    summary: 'No recently reported real estate account information',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including real estate accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P63',
    summary: 'Lack of sufficient relevant real estate account information',
    details:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including real estate accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P64',
    summary: 'No open first mortgage accounts in your credit file',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including first mortgage accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P65',
    summary: 'Lack of sufficient relevant first mortgage account information',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including first mortgage accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P66',
    summary:
      'Balances on open auto accounts are not too high compared to loan amounts',
    details:
      'Your balances on auto accounts are not too high compared to the original loan amounts, which causes your score to improve.',
    recommendation:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    type: 'Positive',
    code: 'P68',
    summary: 'No open auto accounts in your credit file',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including auto accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P69',
    summary: 'Lack of sufficient relevant auto account information',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including auto accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P70',
    summary: 'No open personal installment loans in your credit file',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including personal installment accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P71',
    summary: 'One or more of your installment accounts has been paid on time',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. Paying your bills on time improves your score. At least one of your installment accounts was paid on time.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P72',
    summary:
      'Few or no installment accounts with delinquent or derogatory payment status',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. Paying your bills on time improves your score. You have paid all your installment loans on time or no more than 30 days late.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P73',
    summary:
      'No installment accounts with a severe delinquency or derogatory status',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. Paying your bills on time improves your score. You have paid all your installment accounts on time or no more than 30 days late.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P74',
    summary:
      'Amount of balance paid down on open installment accounts is not too low',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. The amount that has been paid down on your open installment accounts is high. Paying down a high amount of your installment loans increases your score.',
    recommendation:
      'As monthly installment account payments are made, a portion of the outstanding principal balance is reduced, benefitting your score. Whenever possible, further pay down balances on your accounts. Over time this will also have a positive impact on your score.',
  },
  {
    type: 'Positive',
    code: 'P75',
    summary: 'Your most recently opened installment account is not too new',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. Your newest installment account was not opened too recently. As a result, your history of credit management is enough to demonstrate responsible behavior which has improved your score.',
    recommendation:
      "Don't open more accounts than you actually need. Research shows that new accounts indicate greater risk. Your score will benefit as your accounts get older.",
  },
  {
    type: 'Positive',
    code: 'P76',
    summary:
      'Your credit file has enough history on your use of installment loans',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. A credit file with sufficient accounts and credit history, including installment loans, reflects more experience in handling credit. More experience can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P77',
    summary:
      'Newest delinquent/derogatory status on installment accounts not too recent',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. You have an installment account that had a late payment or on which a lender has reported a derogatory status. However, your credit file shows that this event did not occur too recently, having some positive impact on your score.',
    recommendation:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    type: 'Positive',
    code: 'P78',
    summary:
      'Installment account balances not too high compared to loan amounts',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. Your balances on installment accounts are not too high compared to the original loan amounts, which causes your score to improve.',
    recommendation:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    type: 'Positive',
    code: 'P79',
    summary:
      'You have few or no recent delinquencies on your installment accounts',
    details:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. A delinquency is a payment that was made 30 or more days late. You have had no or very few delinquencies recently on your installment accounts, which has caused your score to improve.',
    recommendation:
      'Keep paying bills on time every month since it is important for maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Positive',
    code: 'P81',
    summary: 'No open installment accounts in your credit file',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including installment accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P83',
    summary: 'Lack of sufficient relevant installment account information',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including installment accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P85',
    summary: 'You have few or no inquiries on your credit report',
    details:
      'If a lender runs a credit check when you apply for credit, an inquiry is reported to the credit bureaus. This can lower your score a small amount, typically by 10 to 20 points. The VantageScore credit score model takes rate shopping, e.g., for a mortgage or car loan, into consideration. All inquiries for mortgages, auto loans and major credit cards that appear in your credit file within a 14-day window are counted as a single inquiry. Another time inquiries never count against your score is when you check your own credit or obtain your own score. You have no inquiries or a low number of inquiries on your credit report, which increases your score.',
    recommendation:
      'Apply for credit only when you need it. If you are approved for credit, the small score drop from making an inquiry will disappear within a short time and the score will quickly benefit if you make on-time payments and manage your new account in a responsible fashion.',
  },
  {
    type: 'Positive',
    code: 'P86',
    summary:
      'You have few or no derogatory public records on your credit report',
    details:
      'Public records include information filed or recorded by local, state, federal or other government agencies that is available to the general public. The types of public records that can affect your score include legal judgments against you and tax liens levied by a government authority. You have few or no public records on your credit report, which increases your score.',
    recommendation:
      'Pay all bills on-time and satisfy all judgments. The impact that negative items such as public records have on your credit score will diminish over time.',
  },
  {
    type: 'Positive',
    code: 'P87',
    summary:
      'You have few or no unsatisfied public records on your credit report',
    details:
      'Public records include information filed or recorded by local, state, federal or other government agencies that is available to the general public. The types of public records that can affect your score include legal judgments against you and tax liens levied by a government authority. You have few or no public records on your credit report, which increases your score.',
    recommendation:
      'Pay all bills on-time and satisfy all judgments. The impact that negative items such as public records have on your credit score will diminish over time.',
  },
  {
    type: 'Positive',
    code: 'P88',
    summary:
      'You have no recent derogatory public records on your credit report',
    details:
      'Public records include information filed or recorded by local, state, federal or other government agencies that is available to the general public. The types of public records that can affect your score include legal judgments against you and tax liens levied by a government authority. You have few or no public records on your credit report, which increases your score.',
    recommendation:
      'Pay all bills on-time and satisfy all judgments. The impact that negative items such as public records have on your credit score will diminish over time.',
  },
  {
    type: 'Positive',
    code: 'P90',
    summary: 'You have one or more discharged bankruptcies',
    details:
      'You have one or more bankruptcies on your credit report. However, they have been discharged.',
    recommendation:
      'Make all future payments on time. The impact on your credit score from the bankruptcy will diminish over time.',
  },
  {
    type: 'Positive',
    code: 'P92',
    summary: 'No open student loan accounts in your credit file',
    details:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including student loan accounts, can have a positive impact on your score.',
    recommendation:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    type: 'Positive',
    code: 'P93',
    summary:
      'No student loan accounts with a severe delinquency or derogatory status',
    details:
      'Paying your bills on time improves your score. You have paid all your student loans on time or no more than 30 days late.',
    recommendation:
      'Keep paying bills on time every month since it is important for maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    type: 'Positive',
    code: 'P94',
    summary:
      'Amount of balance paid down on open student loan accounts is not too low',
    details:
      'The amount that has been paid down on your open student loan accounts is high. Paying down a high amount of your student loans increases your score.',
    recommendation:
      'As monthly student loan account payments are made, a portion of the outstanding principal balance is reduced, benefitting your score. Whenever possible, further pay down balances on your accounts. Over time this will also have a positive impact on your score.',
  },
  {
    type: 'Positive',
    code: 'P95',
    summary: 'You have few or no unpaid collection agency accounts',
    details:
      'Some collection agencies report account information to credit bureaus just like lenders do. Your credit file has no or few accounts that have been sent to a collection agency and remain unpaid, which increases your score.',
    recommendation:
      'Satisfy all collection accounts and pay all other accounts on time each month. The impact that negative items such as collections accounts have on your credit score will diminish over time.',
  },
  {
    type: 'Positive',
    code: 'P96',
    summary: 'You have few or no collection agency account balances',
    details:
      'Some collection agencies report account information to credit bureaus just like lenders do. Your credit file has no or few accounts that have been sent to a collection agency and remain unpaid, which increases your score.',
    recommendation:
      'Satisfy all collection accounts and pay all other accounts on time each month. The impact that negative items such as collections accounts have on your credit score will diminish over time.',
  },
  {
    type: 'Positive',
    code: 'P98',
    summary: 'There is no bankruptcy on your credit report',
    details:
      'You have no bankruptcy on your credit report, which increases your score.',
    recommendation:
      'Keep paying bills on time every month since it is important for maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
];

const accountHistoryStatus = {
  1: '30',
  2: '60',
  3: '90',
  4: '120',
  5: '150',
  6: '180',
  7: 'PP',
  8: 'RF',
  9: 'CO',
  C: 'OK',
  ' ': ' ',
};

function sanitizeString(input: string, charsToRemove = '') {
  if (!input) return '';

  let sanitized = input.trim();
  sanitized = sanitized.replace(/\s+/g, ' ');
  if (charsToRemove) {
    const pattern = new RegExp(
      `^[${charsToRemove}]+|[${charsToRemove}]+$`,
      'g',
    );
    sanitized = sanitized.replace(pattern, '');
  }

  return sanitized;
}
function sanitizeNumber(input: string, defaultValue = 0) {
  if (!input) return defaultValue;

  const sanitized = input.trim();
  const result = parseFloat(sanitized);
  return Math.round(result) || defaultValue;
}
function sanitizeDate(input: string) {
  if (!input) return null;

  const padZero = (value: string) => (value.length === 1 ? `0${value}` : value);

  const isValidDatePart = (year: string, month = '01', day = '01') => {
    const monthInt = parseInt(month, 10);
    const dayInt = parseInt(day, 10);
    return (
      year.length === 4 &&
      monthInt >= 1 &&
      monthInt <= 12 &&
      dayInt >= 1 &&
      dayInt <= 31
    );
  };
  const sanitized = input.trim();

  if (sanitized.includes('T')) {
    return `${sanitized.split('T')[0]}T00:00:00.000Z`;
  }
  if (sanitized.includes('-') || sanitized.includes('/')) {
    const [year, month = '01', day = '01'] = (
      sanitized.includes('-')
        ? sanitized.split('-')
        : sanitized.split('/').reverse()
    ).map(padZero);

    if (isValidDatePart(year, month, day)) {
      return `${year}-${month}-${day}T00:00:00.000Z`;
    }
  } else if (sanitized.length === 4 && isValidDatePart(sanitized)) {
    return `${sanitized}-01-01T00:00:00.000Z`;
  }

  return null;
}

function removeAtFromKeys(obj: any): any {
  if (Array.isArray(obj)) {
    return obj.map((item) => removeAtFromKeys(item));
  }
  if (typeof obj === 'object' && obj !== null) {
    if (
      Object.keys(obj).length === 1 &&
      Object.prototype.hasOwnProperty.call(obj, '$')
    ) {
      return obj.$;
    }
    const newObj = {};
    Object.keys(obj).forEach((key) => {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const newKey = key.replace('@', '');
        newObj[newKey] = removeAtFromKeys(obj[key]);
      }
    });
    return newObj;
  }
  return obj;
}

function sanitizeStringsInObject(obj: any): any {
  if (Array.isArray(obj)) {
    return obj.map((item) => sanitizeStringsInObject(item));
  }
  if (typeof obj === 'object' && obj !== null) {
    const newObj = {};
    Object.keys(obj).forEach((key) => {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        newObj[key] = sanitizeStringsInObject(obj[key]);
      }
    });
    return newObj;
  }
  if (typeof obj === 'string') {
    return sanitizeString(obj);
  }
  return obj;
}

function getStreetAddress(address: any) {
  return [
    address?.unparsedStreet,
    address?.houseNumber,
    address?.direction,
    address?.streetName,
    address?.streetType,
    address?.postDirection,
    address?.unit,
  ]
    .filter(Boolean)
    .join(' ');
}

export type ProcessedReport = {
  generalInfo: Partial<ValidatedReport>;
  creditScores: ValidatedCreditScore[];
  customerStatements: ValidatedCustomerStatement[];
  personalInformation: ValidatedPersonalInformation[];
  summaries: ValidatedSummary[];
  inquiries: ValidatedInquiry[];
  creditorContacts: ValidatedCreditor[];
  accounts: ValidatedAccount[];
};

export const processReportNetworkData = (
  reportObject: any,
): ProcessedReport => {
  const reportData = removeAtFromKeys(reportObject);

  const creditReportData = reportData?.BundleComponents?.BundleComponent;

  const bureaus = ['TransUnion', 'Experian', 'Equifax'];

  //  General Info
  const generalInfo: Partial<Report> = {
    name: 'Three Bureau Credit Report',
    reference: '',
    date: '',
  };

  const creditReportDetails = creditReportData.find(
    (_reportData: any) => _reportData.Type === 'MergeCreditReports',
  )?.TrueLinkCreditReportType;

  //  Customer Statement
  const customerStatements: CustomerStatement[] = bureaus.reduce(
    (bureauCustomerStatements: any, bureau) => {
      const bureauCustomerStatement = {
        statement: '',
        bureau,
      };

      const customerStatementDetails =
        creditReportDetails?.Borrower?.CreditStatement?.filter(
          (customerStatementData: any) =>
            customerStatementData?.Source?.Bureau?.abbreviation === bureau,
        );

      if (customerStatementDetails) {
        bureauCustomerStatement.statement = customerStatementDetails
          .map((customerStatementData: any) => customerStatementData?.statement)
          .join(' ');
      }

      bureauCustomerStatements.push(bureauCustomerStatement);

      return bureauCustomerStatements;
    },
    [],
  );

  // Personal Information
  const personalInformation: PersonalInformation[] = bureaus.reduce(
    (bureauPersonalInformation: any, bureau) => {
      const bureauInformation: any = {
        name: '',
        knownAs: '',
        former: '',
        dateOfBirth: '',
        currentAddresses: [],
        previousAddresses: [],
        employers: [],
        knownAsDetails: [],
        nameDetails: [],
        currentAddressDetails: [],
        previousAddressDetails: [],
        employerDetails: [],
        bureau,
      };

      const nameDetails = creditReportDetails?.Borrower?.BorrowerName?.filter(
        (personalInformationData: any) =>
          personalInformationData?.Source?.Bureau?.abbreviation === bureau &&
          personalInformationData.NameType?.abbreviation === 'Primary',
      );
      if (nameDetails) {
        bureauInformation.nameDetails = nameDetails?.map((nameData: any) => ({
          firstName: nameData?.Name?.first,
          middleName: nameData?.Name?.middle,
          lastName: nameData?.Name?.last,
        }));
        bureauInformation.name = [
          bureauInformation.nameDetails?.[0]?.firstName,
          bureauInformation.nameDetails?.[0]?.middleName,
          bureauInformation.nameDetails?.[0]?.lastName,
        ]
          .filter(Boolean)
          .join(' ');
      }

      const knownAsDetails =
        creditReportDetails?.Borrower?.BorrowerName?.filter(
          (personalInformationData: any) =>
            personalInformationData?.Source?.Bureau?.abbreviation === bureau &&
            personalInformationData.NameType?.abbreviation === 'Also Known As',
        );
      if (knownAsDetails) {
        bureauInformation.knownAsDetails = knownAsDetails?.map(
          (nameData: any) => ({
            firstName: nameData?.Name?.first,
            middleName: nameData?.Name?.middle,
            lastName: nameData?.Name?.last,
          }),
        );
        bureauInformation.knownAs = [
          bureauInformation.knownAsDetails?.[0]?.firstName,
          bureauInformation.knownAsDetails?.[0]?.middleName,
          bureauInformation.knownAsDetails?.[0]?.lastName,
        ]
          .filter(Boolean)
          .join(' ');
      }

      const dateOfBirthDetails = creditReportDetails?.Borrower?.Birth?.find(
        (personalInformationData: any) =>
          personalInformationData?.Source?.Bureau?.abbreviation === bureau,
      ).date;
      if (dateOfBirthDetails) {
        bureauInformation.dateOfBirth = sanitizeDate(dateOfBirthDetails);
      }

      const currentAddressDetails =
        creditReportDetails?.Borrower?.BorrowerAddress?.filter(
          (personalInformationData: any) =>
            personalInformationData?.Source?.Bureau?.abbreviation === bureau,
        );
      if (currentAddressDetails) {
        bureauInformation.currentAddressDetails = currentAddressDetails?.map(
          (addressData: any) => ({
            street: getStreetAddress(addressData?.CreditAddress)?.trim(),
            city: addressData?.CreditAddress?.city?.trim(),
            state: addressData?.CreditAddress?.stateCode?.trim(),
            zipCode: addressData?.CreditAddress?.postalCode?.trim(),
            updatedAt: sanitizeDate(addressData?.dateReported),
          }),
        );
        bureauInformation.currentAddresses =
          bureauInformation.currentAddressDetails.map((addressDetails: any) =>
            [
              addressDetails.street,
              addressDetails.city,
              addressDetails.state,
              addressDetails.zipCode,
            ]
              .filter(Boolean)
              .join(', '),
          );
      }

      const previousAddressDetails =
        creditReportDetails?.Borrower?.PreviousAddress?.filter(
          (personalInformationData: any) =>
            personalInformationData?.Source?.Bureau?.abbreviation === bureau,
        );
      if (previousAddressDetails) {
        bureauInformation.previousAddressDetails = previousAddressDetails?.map(
          (addressData: any) => ({
            street: getStreetAddress(addressData?.CreditAddress)?.trim(),
            city: addressData?.CreditAddress?.city?.trim(),
            state: addressData?.CreditAddress?.stateCode?.trim(),
            zipCode: addressData?.CreditAddress?.postalCode?.trim(),
            updatedAt: sanitizeDate(addressData?.dateReported),
          }),
        );
        bureauInformation.previousAddresses =
          bureauInformation.previousAddressDetails.map((addressDetails: any) =>
            [
              addressDetails.street,
              addressDetails.city,
              addressDetails.state,
              addressDetails.zipCode,
            ]
              .filter(Boolean)
              .join(', '),
          );
      }

      const employerDetails = creditReportDetails?.Borrower?.Employer?.filter(
        (personalInformationData: any) =>
          personalInformationData?.Source?.Bureau?.abbreviation === bureau &&
          personalInformationData?.name,
      );
      if (employerDetails) {
        bureauInformation.employerDetails = employerDetails?.map(
          (employerData: any) => ({
            name: employerData?.name,
            updatedAt: sanitizeDate(employerData?.dateUpdated),
          }),
        );
        bureauInformation.employers = bureauInformation.employerDetails.map(
          (employerData: any) => employerData.name,
        );
      }

      bureauPersonalInformation.push(bureauInformation);

      return bureauPersonalInformation;
    },
    [],
  );

  //  Credit Score
  const creditScores: CreditScore[] = bureaus.reduce(
    (bureauCreditScores: any, bureau) => {
      const bureauCreditScore: any = {
        score: 0,
        minScore: 300,
        maxScore: 850,
        lenderRank: 'None',
        scoreFactors: [],
        riskFactor: '',
        bureau,
      };

      const creditScoreDetails = creditReportData.find(
        (creditScoreData: any) =>
          creditScoreData?.CreditScoreType?.Source?.Bureau?.abbreviation ===
          bureau,
      );

      if (creditScoreDetails) {
        bureauCreditScore.score = sanitizeNumber(
          creditScoreDetails?.CreditScoreType?.riskScore,
        );

        bureauCreditScore.lenderRank = creditScoreRanges?.find(
          ({ max }) => bureauCreditScore.score <= max,
        )?.rank;

        bureauCreditScore.scoreFactors =
          creditScoreDetails?.CreditScoreType?.CreditScoreFactor.map(
            (factor: any) =>
              scoreFactorsData.find(
                (_scoreFactor) => _scoreFactor.code === factor?.bureauCode,
              ),
          ).filter(Boolean);

        bureauCreditScore.riskFactor = bureauCreditScore.scoreFactors
          .filter((factor: any) => factor.type === 'Negative')
          .map((factor: any) => factor.summary)
          .join(' [-] [+] ');

        if (creditScoreDetails?.CreditScoreType?.Source?.InquiryDate)
          generalInfo.date = sanitizeDate(
            creditScoreDetails?.CreditScoreType?.Source?.InquiryDate,
          );
        if (creditScoreDetails?.CreditScoreType?.Source?.Reference)
          generalInfo.reference =
            creditScoreDetails?.CreditScoreType?.Source?.Reference;
      }

      bureauCreditScores.push(bureauCreditScore);

      return bureauCreditScores;
    },
    [],
  );

  //  Summary
  const summaries: Summary[] = bureaus.reduce(
    (bureauSummaries: any, bureau) => {
      const bureauSummary = {
        totalAccounts: 0,
        openAccounts: 0,
        closedAccounts: 0,
        delinquentAccounts: 0,
        derogatoryAccounts: 0,
        collection: 0,
        balance: 0,
        payments: 0,
        publicRecords: 0,
        inquiries: 0,
        bureau,
      };

      const accountSummaryDetails =
        creditReportDetails?.Summary?.TradelineSummary?.[bureau];
      if (accountSummaryDetails) {
        bureauSummary.totalAccounts = sanitizeNumber(
          accountSummaryDetails?.TotalAccounts,
        );
        bureauSummary.openAccounts = sanitizeNumber(
          accountSummaryDetails?.OpenAccounts,
        );
        bureauSummary.closedAccounts = sanitizeNumber(
          accountSummaryDetails?.CloseAccounts,
        );
        bureauSummary.delinquentAccounts = sanitizeNumber(
          accountSummaryDetails?.DelinquentAccounts,
        );
        bureauSummary.derogatoryAccounts = sanitizeNumber(
          accountSummaryDetails?.DerogatoryAccounts,
        );
        bureauSummary.balance = sanitizeNumber(
          accountSummaryDetails?.TotalBalances,
        );
        bureauSummary.payments = sanitizeNumber(
          accountSummaryDetails?.TotalMonthlyPayments,
        );
      }

      const publicRecordSummaryDetails =
        creditReportDetails?.Summary?.PublicRecordSummary?.[bureau];
      if (publicRecordSummaryDetails) {
        bureauSummary.publicRecords = sanitizeNumber(
          publicRecordSummaryDetails?.NumberOfRecords,
        );
      }

      const inquirySummaryDetails =
        creditReportDetails?.Summary?.InquirySummary?.[bureau];
      if (inquirySummaryDetails) {
        bureauSummary.inquiries = sanitizeNumber(
          inquirySummaryDetails?.NumberInLast2Years,
        );
      }

      bureauSummaries.push(bureauSummary);

      return bureauSummaries;
    },
    [],
  );

  // Inquiry
  const inquiries: Inquiry[] =
    creditReportDetails?.InquiryPartition?.map((inquiryData: any) => {
      const inquiry = {
        creditor: inquiryData?.Inquiry?.subscriberName,
        type: inquiryData?.Inquiry?.IndustryCode?.description,
        date: sanitizeDate(inquiryData?.Inquiry?.inquiryDate),
        bureau: inquiryData?.Inquiry?.Source?.Bureau?.abbreviation,
      };

      return inquiry;
    }) || [];

  // Creditor Contact
  const creditorContacts: Creditor[] =
    creditReportDetails?.Subscriber?.map((creditorContactData: any) => {
      const creditorContact = {
        name: creditorContactData?.name,
        phone: creditorContactData?.telephone,
        address: '',
        addressDetails: {
          street: getStreetAddress(creditorContactData?.CreditAddress)?.trim(),
          city: creditorContactData?.CreditAddress?.city?.trim(),
          state: creditorContactData?.CreditAddress?.stateCode?.trim(),
          postcode: creditorContactData?.CreditAddress?.postalCode?.trim(),
        },
        industry: creditorContactData?.IndustryCode?.description,
        bureau: creditorContactData?.Source?.Bureau?.abbreviation,
      };
      creditorContact.address = [
        creditorContact.addressDetails.street,
        creditorContact.addressDetails.city,
        creditorContact.addressDetails.state,
        creditorContact.addressDetails.postcode,
      ]
        .filter(Boolean)
        .join(', ');

      return creditorContact;
    }) || [];

  // Account History
  const accounts: Account[] =
    creditReportDetails?.TradeLinePartition?.reduce(
      (accountsData: any[], accountGroupDetails: any, index: number) => {
        const bureauAccounts = Array.isArray(accountGroupDetails.Tradeline)
          ? accountGroupDetails.Tradeline
          : [accountGroupDetails.Tradeline];

        const accountMonthlyHistoryDates = bureauAccounts
          .map(
            (accountGroupData: any) =>
              accountGroupData?.GrantedTrade?.PayStatusHistory
                ?.MonthlyPayStatus,
          )
          .flat(1)
          .filter(Boolean)
          .map(({ date }: any) => `${date.slice(0, -2)}01`)
          .sort((a: string, b: string) => +new Date(b) - +new Date(a));

        const paymentHistoryStartDate = new Date(
          accountMonthlyHistoryDates[accountMonthlyHistoryDates.length - 1],
        );
        const paymentHistoryEndDate = new Date(accountMonthlyHistoryDates[0]);
        const paymentHistoryIteratorDate = new Date(paymentHistoryStartDate);

        const months = [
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
        ];

        const accountPaymentHistory: any = [];

        while (paymentHistoryIteratorDate <= paymentHistoryEndDate) {
          accountPaymentHistory.push({
            month: months[paymentHistoryIteratorDate.getMonth()],
            year: paymentHistoryIteratorDate.getFullYear().toString().slice(-2),
            date: `${paymentHistoryIteratorDate.getFullYear()}-${String(
              paymentHistoryIteratorDate.getMonth() + 1,
            ).padStart(2, '0')}-01`,
          });
          paymentHistoryIteratorDate.setMonth(
            paymentHistoryIteratorDate.getMonth() + 1,
          );
        }

        const accountsDetails = bureauAccounts?.map((accountGroupData: any) => {
          const paymentHistoryData =
            accountGroupData?.GrantedTrade?.PayStatusHistory?.MonthlyPayStatus?.map(
              (historyData: any) => ({
                ...historyData,
                date: `${historyData.date.slice(0, -2)}01`,
              }),
            );

          const paymentHistory = (
            accountPaymentHistory.map((_paymentHistory: any) => ({
              month: _paymentHistory.month,
              year: _paymentHistory.year,
              status:
                accountHistoryStatus[
                  paymentHistoryData?.find(
                    (historyData: any) =>
                      historyData.date === _paymentHistory.date,
                  )?.status
                ] || '',
            })) || []
          ).slice(0, 24);

          let remarks = 'None';
          const paymentStatus = paymentHistory.map(
            (payment: any) => payment.status,
          );
          const negativeStatuses = [
            'CO',
            'RF',
            '30',
            '60',
            '90',
            '120',
            '150',
            '180',
          ];
          const positiveStatuses = ['OK'];

          if (negativeStatuses.some((status) => paymentStatus.includes(status)))
            remarks = 'Negative';
          if (positiveStatuses.some((status) => paymentStatus.includes(status)))
            remarks = 'Positive';

          const account = {
            creditorId: `${accountGroupDetails?.accountTypeAbbreviation?.toLowerCase()}_${index}`, // accountId
            number: accountGroupData?.accountNumber?.replace('-', ''),
            creditor: accountGroupData?.creditorName,
            balance: sanitizeNumber(accountGroupData?.currentBalance),
            creditLimit: sanitizeNumber(
              accountGroupData.GrantedTrade?.CreditLimit,
            ),
            bureauCode: accountGroupData.AccountDesignator?.abbreviation, // designator
            dateOpened: sanitizeDate(accountGroupData?.dateOpened),
            lastActive: sanitizeDate(accountGroupData?.dateAccountStatus),
            lastPayment: sanitizeDate(
              accountGroupData.GrantedTrade?.dateLastPayment,
            ),
            lastReported: sanitizeDate(accountGroupData?.dateReported),
            highCredit: sanitizeNumber(accountGroupData?.highBalance),
            monthlyPayment: sanitizeNumber(
              accountGroupData.GrantedTrade?.monthlyPayment,
            ),
            pastDue: sanitizeNumber(
              accountGroupData.GrantedTrade?.amountPastDue,
            ),
            paymentStatus: accountGroupData?.PayStatus?.description,
            status: accountGroupData.AccountCondition?.description,
            termMonths: sanitizeNumber(
              accountGroupData.GrantedTrade?.termMonths,
            ),
            type: accountGroupData.GrantedTrade?.CreditType?.description, // creditType
            typeDetail: accountGroupData.GrantedTrade?.AccountType?.description, // accountType
            industry: accountGroupData?.IndustryCode?.description,
            commentDetails:
              (Array.isArray(accountGroupData.Remark)
                ? accountGroupData.Remark
                : [accountGroupData.Remark]
              )
                ?.map((remark: any) => remark?.RemarkCode?.description)
                .filter(Boolean) || [],
            comments: '',
            paymentHistory,
            remarks,
            bureau: accountGroupData.Source.Bureau?.abbreviation,
          };
          account.comments = account.commentDetails?.join('. ') || '';
          return account;
        });

        accountsData.push(...accountsDetails);
        return accountsData;
      },
      [],
    ) || [];

  const report = sanitizeStringsInObject({
    generalInfo,
    creditScores,
    customerStatements,
    personalInformation,
    summaries,
    inquiries,
    creditorContacts,
    accounts,
  });

  return report;
};
