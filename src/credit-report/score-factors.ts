export const scoreFactors = [
  {
    code_type: 'Negative',
    factor_code: '04',
    short_form_description:
      'The balances on your accounts are too high compared to loan amounts',
    long_form_description:
      'The balances on your accounts are high compared to the original loan amounts, lowering your score.',
    score_factor_tip:
      'Paying down the balances on your accounts will benefit your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '05',
    short_form_description:
      'Too many of the delinquencies on your accounts are recent',
    long_form_description:
      'A delinquency is a payment that was made 30 or more days late.  Too many late payments occurred recently on some of your accounts.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '06',
    short_form_description:
      'You have too many accounts that were opened recently',
    long_form_description:
      'Because too many of your accounts were opened recently, the history on those new accounts is not long enough to provide sufficient payment and account history to demonstrate responsible behavior on those accounts.  In addition, having multiple accounts that are relatively new is seen as a higher risk because of the possibility of becoming overextended, which can then lead to late payments or defaulting on the account.',
    score_factor_tip:
      'Use your existing credit responsibly and make your payments on time. Your credit score will benefit as you make payments on time and manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs and avoid applying for more credit than you need.',
  },
  {
    code_type: 'Negative',
    factor_code: '07',
    short_form_description:
      'You have too many delinquent or derogatory accounts',
    long_form_description:
      'You have had too many accounts with payments that are at least 30 days late and/or on which a lender has reported a derogatory status.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '08',
    short_form_description:
      'You have either very few loans or too many loans with recent delinquencies',
    long_form_description:
      'You have had too many accounts with late payments or do not have enough loans to provide sufficient information about your credit behaviors. Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '09',
    short_form_description:
      'The worst payment status on your accounts is delinquent or derogatory',
    long_form_description:
      'Your credit file is showing an account with a payment that was at least 30 days late and/or on which a lender has reported a derogatory status.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '10',
    short_form_description:
      'You have either very few loans or too many loans with delinquencies',
    long_form_description:
      'You have had too many accounts with late payments or do not have enough loans to provide sufficient information about your credit behaviors. Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '11',
    short_form_description:
      'The total of your delinquent or derogatory account balances is too high',
    long_form_description:
      "The total of the balances is high on your accounts with late payments or on which a lender has reported the account derogatory. Late payments are a proven indicator of risk.  When credit line balances approach credit limits, risk is further increased because you don't have much credit available should it be needed, creating a greater chance of becoming overextended.",
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.  Whenever possible, pay down balances on your accounts.  Over time these actions will benefit your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '12',
    short_form_description:
      'The date that you opened your oldest account is too recent',
    long_form_description:
      'Your oldest account is still too recent.  A credit file containing older accounts will have a positive impact on your credit score because it demonstrates that you are experienced managing credit.',
    score_factor_tip:
      "Don't open more accounts than you actually need.  Research shows that new accounts indicate greater risk.  Your score will benefit as your accounts get older.",
  },
  {
    code_type: 'Negative',
    factor_code: '13',
    short_form_description: 'Your most recently opened account is too new',
    long_form_description:
      'The account that you opened most recently is still too new.  A credit file containing older accounts will have a positive impact on your credit score because it demonstrates that you are experienced managing credit.',
    score_factor_tip:
      "Don't open more accounts than you actually need.  Research shows that new accounts indicate greater risk, especially if overall account history isn't long.  Your score will benefit as your accounts get older.",
  },
  {
    code_type: 'Negative',
    factor_code: '14',
    short_form_description: 'Lack of sufficient credit history',
    long_form_description:
      'Your credit file does not contain enough information about your use of credit.  A credit file with older accounts and/or more accounts reflects more experience with handling credit and can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '15',
    short_form_description:
      'Newest delinquent or derogatory payment status on your accounts is too recent',
    long_form_description:
      'You have an account that had a late payment or on which a lender has reported a derogatory status.  Your credit file shows that this event occurred too recently.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Negative',
    factor_code: '16',
    short_form_description:
      'The total of all balances on your open accounts is too high',
    long_form_description:
      "The total that you owe on all your accounts is high.  Maintaining high balances has proven to be risky behavior because you don't have much credit available should it be needed, creating a greater chance of becoming overextended.  People with the highest credit scores keep their account balances low.",
    score_factor_tip:
      'Whenever possible, pay down balances on your accounts.  Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '17',
    short_form_description:
      'Balances on previously delinquent accounts are too high compared to loan amts',
    long_form_description:
      "You've been late on at least one payment in the past, and the balances on the accounts that had late payments are high compared to the original loan amount or the credit limit on a revolving account.  Late payments are a proven indicator of risk.  When balances are close to the original loan amount or approach credit limits, risk is further increased because you don't have much credit available should it be needed, creating a greater chance of becoming overextended.  People with the best scores have no late payments and keep their balances low.",
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.  Whenever possible, pay down balances on your accounts.  Over time these actions will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '18',
    short_form_description:
      'Total of balances on accounts never late is too high compared to loan amounts',
    long_form_description:
      "You have some accounts in your credit file with balances that are high compared to the original loan amount or the limit on a revolving account.  The good news is that you've never been late on these accounts.  Maintaining high balances has proven to be risky behavior because you don't have much credit available should it be needed, creating a greater chance of becoming overextended.  People with the highest credit scores keep their account balances low.",
    score_factor_tip:
      'Whenever possible, pay down balances on your accounts.  Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '21',
    short_form_description: 'No open accounts in your credit file',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Because you have no open accounts, your credit file does not contain enough information about your use of credit.  A mix of different types of open and active credit accounts can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '22',
    short_form_description: 'No recently reported account information',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Because you have no accounts where a lender has reported recent activity, your credit file does not contain enough information about your use of credit.  A mix of different types of open and active credit accounts with can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '23',
    short_form_description: 'Lack of sufficient relevant account information',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not have enough credit behavior information about your loans.  A mix of different types of open and active credit accounts can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '29',
    short_form_description:
      'Too many of your open bankcard or revolving accounts have a balance',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  Carrying a balance on too many bankcards and revolving accounts is an indicator of increased risk.  People who carry balances on multiple bankcards or revolving accounts have reduced available credit to use if needed, creating a greater chance of becoming overextended.',
    score_factor_tip:
      'Pay down your existing balances, and then pay your balance in full each month as often as possible.',
  },
  {
    code_type: 'Negative',
    factor_code: '30',
    short_form_description:
      'Too few of your bankcard or other revolving accounts have high limits',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  Having too few accounts with high credit limits is an indicator that you lack available credit.  Having higher limits gives you access to credit without seeking new loans or becoming overextended _ which are triggers for higher risk.',
    score_factor_tip:
      'Use credit responsibly and always make payments on time with your existing accounts.  After a period of successfully managing your accounts, you can seek increases to your credit limit.',
  },
  {
    code_type: 'Negative',
    factor_code: '31',
    short_form_description:
      'Too many bankcard or other revolving accounts were opened recently',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  Opening multiple bankcards or other revolving accounts in a relatively short period of time is a proven indicator of increased risk because the history on those new accounts is not long enough to provide sufficient payment and account information to demonstrate responsible behavior on those accounts.  In addition, having multiple accounts that are relatively new is seen as a higher risk because of the possibility of becoming overextended, which can then lead to late payments or defaulting on the account.',
    score_factor_tip:
      'Use your existing credit responsibly and make your payments on time. Your credit score will benefit as you make payments on time and manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs so you can avoid applying for more credit than you need.',
  },
  {
    code_type: 'Negative',
    factor_code: '32',
    short_form_description:
      'Balances on bankcard or revolving accounts too high compared to credit limits',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  You have bankcard or revolving accounts in your credit file with balances that are high compared to the credit limit on the account, which is a proven indicator of increased risk.',
    score_factor_tip:
      'Pay down balances on your accounts and keep them below 30% of the total credit limit on that account.  Over time this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '33',
    short_form_description:
      'Your worst bankcard or revolving account status is delinquent or derogatory',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  Your credit file is showing a bankcard or revolving account with a payment that was at least 30 days late and/or an account on which a lender has reported a derogatory status.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.  Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '34',
    short_form_description:
      'Total of all balances on bankcard or revolving accounts is too high',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The total combined amount you owe on all of your bankcards and revolving accounts is high, a sign of increased risk. People who carry balances on multiple bankcards or other revolving accounts have reduced available credit to use if needed, creating a greater chance of becoming overextended.',
    score_factor_tip:
      'Pay down the balances on your accounts. Ideally, the balance on any revolving account should be 30% or less of the total credit limit on that account.',
  },
  {
    code_type: 'Negative',
    factor_code: '35',
    short_form_description:
      'Your highest bankcard or revolving account balance is too high',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  You have a bankcard or revolving account in your credit file with a high balance, a sign of increased risk. People who carry balances on bankcards or other revolving accounts have reduced available credit to use if needed, creating a greater chance of becoming overextended.',
    score_factor_tip:
      'Pay down the balances on your accounts. Ideally, the balance on any revolving account should be 30% or less of the total credit limit on that account.',
  },
  {
    code_type: 'Negative',
    factor_code: '36',
    short_form_description:
      'Your largest credit limit on open bankcard or revolving accounts is too low',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The largest credit limit among all the open bankcard or revolving accounts in your credit file is low.  Having higher limits gives you access to credit without seeking new loans or becoming overextended _ which are triggers for higher risk.',
    score_factor_tip:
      'Use credit responsibly and always make payments on time with your existing accounts.  After a period of successfully managing your accounts, you can seek increases to your credit limit.',
  },
  {
    code_type: 'Negative',
    factor_code: '39',
    short_form_description:
      'Available credit on your open bankcard or revolving accounts is too low',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The amount of credit you have available to use on your open bankcards or revolving accounts is low.  Having higher limits gives you access to credit without seeking new loans or becoming overextended _ which are triggers for higher risk.',
    score_factor_tip:
      'Use credit responsibly and always make payments on time with your existing accounts.  After a period of successfully managing your accounts, you can seek increases to your credit limit.',
  },
  {
    code_type: 'Negative',
    factor_code: '40',
    short_form_description:
      'The date you opened your oldest bankcard or revolving account is too recent',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  Your oldest bankcard or revolving account is still too new.  A credit file containing older accounts will have a positive impact on your credit score because it demonstrates that you are experienced managing credit.',
    score_factor_tip:
      "Don't open more accounts than you actually need.  Research shows that new accounts indicate greater risk.  Your score will benefit as your accounts get older.",
  },
  {
    code_type: 'Negative',
    factor_code: '42',
    short_form_description:
      'The date you opened your newest bankcard or revolving account is too recent',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The bankcard or revolving account that you opened most recently is still too new.  A credit file containing older accounts will have a positive impact on your credit score because it demonstrates that you are experienced managing credit.',
    score_factor_tip:
      "Don't open more accounts than you actually need.  Research shows that new accounts indicate greater risk, especially if overall account history isn't long.  Your score will benefit as your accounts get older.",
  },
  {
    code_type: 'Negative',
    factor_code: '43',
    short_form_description:
      'Lack of sufficient credit history on bankcard or revolving accounts',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  Your credit file does not contain enough information about your use of bankcards or revolving accounts.  A credit file with older accounts and/or more accounts reflects more experience with handling credit and can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '44',
    short_form_description:
      'Too many bankcard or revolving accounts with delinquent or derogatory status',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  You have had too many bankcard or revolving accounts with payments that are at least 30 days late and/or on which a lender has reported a derogatory status.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '45',
    short_form_description:
      'Total balances too high on delinquent/derogatory bankcard or revolving accounts',
    long_form_description:
      "Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The total of the balances is high on your bankcard or revolving accounts with late payments or on which a lender has reported a derogatory.  Late payments are a proven indicator of risk.  When credit line balances approach credit limits, risk is further increased because you don't have much credit available should it be needed, creating a greater chance of becoming overextended.",
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.  Whenever possible, pay down balances on your accounts.  Over time these actions will benefit your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '47',
    short_form_description:
      'No open bankcard or revolving accounts in your credit file',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.   The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Because you have no open bankcards or revolving accounts, your credit file does not contain enough information about your use of credit.  A mix of different types of open and active credit accounts, including bankcards and other revolving accounts, can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '48',
    short_form_description:
      'No bankcard or revolving recently reported account information',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Because you have no bankcard or revolving accounts where a lender has reported recent activity, your credit file does not contain enough information about your use of this kind of credit.  A mix of different types of open and active credit accounts, including bankcards and other revolving accounts, can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '49',
    short_form_description:
      'Lack of sufficient relevant bankcard or revolving account information',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts.  Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not have enough credit behavior information about your bankcard or revolving accounts. A mix of different types of open and active credit accounts, including bankcard and other revolving accounts, can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '53',
    short_form_description:
      'The worst status on your real estate accounts is delinquent or derogatory',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  Your credit file is showing a real estate account with a payment that was at least 30 days late and/or on which a lender has reported a derogatory status.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '54',
    short_form_description:
      'The amount of balance paid down on your open real estate accounts is too low',
    long_form_description:
      "A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  The amount that has been paid down on your open real estate accounts is low.  People who haven't paid down much of their mortgage or other real estate loans are higher credit risks than people who have.",
    score_factor_tip:
      'As monthly real estate payments are made, a portion of the outstanding principal balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your real estate accounts.  Over time this will also have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '55',
    short_form_description:
      'Open real estate account balances are too high compared to their loan amounts',
    long_form_description:
      "A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  The outstanding balances on open real estate accounts remain high compared to the original loan amounts.  People who haven't paid down much of their mortgage or other real estate loans are higher credit risks than people who have.",
    score_factor_tip:
      'As monthly real estate payments are made, a portion of the outstanding principal balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your real estate accounts.  Over time this will also have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '57',
    short_form_description:
      'Too many real estate accounts with delinquent or derogatory payment status',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  You have had too many real estate accounts with payments that are at least 30 days late and/or on which a lender has reported a derogatory status. Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying all bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '58',
    short_form_description:
      'The total of all balances on your open real estate accounts is too high',
    long_form_description:
      "A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  The total that you owe on all of your open real estate accounts is high.  Maintaining high balances has proven to be risky behavior because you don't have much credit available should it be needed, creating a greater chance of becoming overextended.  People with the highest credit scores keep their account balances low.",
    score_factor_tip:
      'As monthly real estate payments are made, a portion of the outstanding principal balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your real estate accounts.  Over time this will also have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '61',
    short_form_description: 'No open real estate accounts in your credit file',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  A mix of different types of open and active credit accounts, including real estate accounts, can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '62',
    short_form_description:
      'No recently reported real estate account information',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Because you have no real estate accounts where a lender has reported recent activity, your credit file does not contain enough information about your use of credit.  A mix of different types of open and active credit accounts with can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '63',
    short_form_description:
      'Lack of sufficient relevant real estate account information',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not contain enough credit behavior information about your real estate accounts.  A mix of different types of open and active credit accounts, including real estate loans, can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '64',
    short_form_description:
      'No open first mortgage accounts in your credit file',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  A mix of different types of open and active credit accounts, including first mortgage accounts, can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '65',
    short_form_description:
      'Lack of sufficient relevant first mortgage account information',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not contain enough credit behavior information about your first mortgage accounts.  A mix of different types of open and active credit accounts, including first mortgage loans, can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '66',
    short_form_description:
      'Your open auto account balances are too high compared to their loan amounts',
    long_form_description:
      'You have auto loans in your credit file with balances that are high compared to the original loan amounts on the account, which is a proven indicator of increased risk.',
    score_factor_tip:
      'As monthly car payments are made, a portion of the outstanding principal balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your auto loan accounts.  Over time this will also have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '68',
    short_form_description: 'No open auto accounts in your credit file',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  A mix of different types of open and active credit accounts, including auto loans, can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '69',
    short_form_description:
      'Lack of sufficient relevant auto  account information',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not contain enough credit behavior information about your auto loans.  A mix of different types of open and active credit accounts, including auto loans, can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '71',
    short_form_description:
      'You have either very few installment loans or too many with delinquencies',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  You have had too many installment accounts with late payments or do not have enough installment loans to provide sufficient information about your credit behaviors.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '72',
    short_form_description:
      'Too many installment accounts with a delinquent or derogatory payment status',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  You have had too many installment accounts that are at least 30 days late and/or on which a lender has reported a derogatory status.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying all bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '73',
    short_form_description:
      'The worst status on your installment accounts is delinquent or derogatory',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  Your credit file is showing an installment account with a payment that was at least 30 days late and/or on which a lender has reported a derogatory status.    Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.  Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '74',
    short_form_description:
      'The balance amount paid down on your open installment accounts is too low',
    long_form_description:
      "An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  The amount that has been paid down on your open installment accounts is low.  People who haven't paid down much of their installment account loan balances are higher credit risks than people who have.",
    score_factor_tip:
      'As monthly installment account payments are made, a portion of the outstanding principal balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your accounts.  Over time this will also have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '75',
    short_form_description:
      'The installment account that you opened most recently is too new',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  The installment account that you opened most recently is still too new.  A credit file containing older accounts will have a positive impact on your credit score because it demonstrates that you are experienced managing credit.',
    score_factor_tip:
      "Don't open more accounts than you actually need.  Research shows that new accounts indicate greater risk, especially if overall account history isn't long.  Your score will benefit as your accounts get older.",
  },
  {
    code_type: 'Negative',
    factor_code: '76',
    short_form_description:
      'You have insufficient credit history on installment loans',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  Your credit file does not contain enough information about your use of installment loans.  A credit file with older accounts and/or more accounts reflects more experience with handling credit and can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '77',
    short_form_description:
      'Newest delinquent or derogatory status on installment accounts is too recent',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  You have an installment account that had a late payment or on which a lender has reported a derogatory status.  Your credit file shows that this event occurred too recently.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Negative',
    factor_code: '78',
    short_form_description:
      'Balances on installment accounts are too high compared to their loan amounts',
    long_form_description:
      "An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  The outstanding balances on open installment accounts remain high compared to the original loan amounts.  People who haven't paid down much of the original amount on installment loans are higher credit risks than people who have.",
    score_factor_tip:
      'As monthly payments are made, a portion of the outstanding principal balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your installment loan accounts.  Over time this will also have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '79',
    short_form_description:
      'Too many of the delinquencies on your installment accounts are recent',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  A delinquency is a payment that was made 30 or more days late. Too many late payments occurred recently on your installment accounts.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '81',
    short_form_description: 'No open installment accounts in your credit file',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  A mix of different types of open and active credit accounts, including installment accounts, can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '83',
    short_form_description:
      'Lack of sufficient relevant installment account information',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan.  Auto loans and student loans are common examples of installment loans.  The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not contain enough information about your installment accounts.  A mix of different types of open and active credit accounts, including installment accounts, can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '84',
    short_form_description:
      'The number of inquiries was also a factor, but effect was not significant',
    long_form_description:
      'If a lender runs a credit check when you apply for credit, an inquiry is reported to the credit bureaus.  This can lower your score a small amount, in this case the drop was not significant.  The VantageScore credit score model takes rate shopping, e.g., for a mortgage or car loan, into consideration.  All inquiries for mortgages, auto loans and major credit cards that appear in your credit file within a 14-day window are interpreted as a single inquiry.  Another time inquiries never count against your score is when you check your own credit or obtain your own credit score.',
    score_factor_tip:
      'Apply for credit only when you need it. If you are approved for credit, the small score drop from making an inquiry will disappear within a short time and the score will quickly benefit if you make on-time payments and manage your new account in a responsible fashion.',
  },
  {
    code_type: 'Negative',
    factor_code: '85',
    short_form_description:
      'You have too many inquiries on your credit report.',
    long_form_description:
      'If a lender runs a credit check when you apply for credit, an inquiry is reported to the credit bureaus.  This can lower your score a small amount, typically by 10 to 20 points.  The VantageScore credit score model takes rate shopping, e.g., for a mortgage or car loan, into consideration.  All inquiries for mortgages, auto loans and major credit cards that appear in your credit file within a 14-day window are interpreted as a single inquiry.  Another time inquiries never count against your score is when you check your own credit or obtain your own credit score.',
    score_factor_tip:
      'Apply for credit only when you need it. If you are approved for credit, the small score drop from making an inquiry will disappear within a short time and the score will quickly benefit if you make on-time payments and manage your new account in a responsible fashion.',
  },
  {
    code_type: 'Negative',
    factor_code: '86',
    short_form_description:
      'Your credit report contains too many derogatory public records',
    long_form_description:
      'Public records include information filed or recorded by local, state, federal or other government agencies that is available to the general public. The types of public records that can affect your credit score include legal judgments against you, or tax liens levied by a government authority.  Public records can have a significant negative impact on your credit score.',
    score_factor_tip:
      'Pay all bills on-time and satisfy all judgments.  The impact that negative items such as public records have on your credit score will diminish over time.',
  },
  {
    code_type: 'Negative',
    factor_code: '87',
    short_form_description:
      'Your credit report contains too many unsatisfied public records',
    long_form_description:
      'Public records include information filed or recorded by local, state, federal or other government agencies that is available to the general public. The types of public records that can affect your credit score include legal judgments against you, or tax liens levied by a government authority.  Your credit file contains public records that remain unpaid.  All public records can have a significant negative impact on your credit score.',
    score_factor_tip:
      'Pay all bills on-time and satisfy all judgments.  The impact that negative items such as public records have on your credit score will diminish over time.',
  },
  {
    code_type: 'Negative',
    factor_code: '88',
    short_form_description:
      'One or more derogatory public records in your credit file is too recent',
    long_form_description:
      'Public records include information filed or recorded by local, state, federal or other government agencies that is available to the general public. The types of public records that can affect your credit score include legal judgments against you, or tax liens levied by a government authority.  Your credit file contains public records that are too recent.  All public records can have a significant negative impact on your credit score.',
    score_factor_tip:
      'Pay all bills on-time and satisfy all judgments.  The impact that negative items such as public records have on your credit score will diminish over time.',
  },
  {
    code_type: 'Negative',
    factor_code: '90',
    short_form_description: 'Too few discharged bankruptcies',
    long_form_description:
      'You have a bankruptcy on your credit report that has not been discharged.',
    score_factor_tip:
      'Complete your bankruptcy plan to have your debts discharged.Â¾ The impact on your credit score from the bankruptcy will diminish over time.',
  },
  {
    code_type: 'Negative',
    factor_code: '93',
    short_form_description:
      'The worst status on your student loan accounts is delinquent or derogatory',
    long_form_description:
      'Your credit file is showing a student loan with a payment that was at least 30 days late and/or on which a lender has reported a derogatory status.  Late payments are a proven indicator of increased risk.  People with late payments are at risk of being overextended, putting existing credit with lenders at risk.',
    score_factor_tip:
      'Paying bills on time every month is important to maintaining a good credit score.  If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.  Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '94',
    short_form_description:
      'The balance amount paid down on your open student loan accounts is too low',
    long_form_description:
      "The amount that has been paid down on your open student loan accounts is low.  People who haven't paid down much of their student loan account balances are higher credit risks than people who have.",
    score_factor_tip:
      'As monthly student loan account payments are made, a portion of the outstanding balance is reduced, benefitting your score.  Whenever possible, further pay down balances on your accounts.  Over time, this will also have a positive impact on your score.',
  },
  {
    code_type: 'Negative',
    factor_code: '95',
    short_form_description:
      'You have too many collection agency accounts that are unpaid',
    long_form_description:
      'Some collection agencies report account information to credit bureaus just like lenders do.  Your credit file has too many accounts that have been sent to a collection agency and remain unpaid.  Unpaid collection accounts in your file can have a significant negative impact on your credit score.',
    score_factor_tip:
      'Satisfy all collection accounts and pay all other accounts on time each month.  The impact that negative items such as collections accounts have on your credit score will diminish over time.',
  },
  {
    code_type: 'Negative',
    factor_code: '96',
    short_form_description:
      'The total you owe on collection agency accounts is high',
    long_form_description:
      'Some collection agencies report account information to credit bureaus just like lenders do.  Your credit file indicates the amount of money you owe to collection agencies is high.  Unpaid collection accounts in your file can have a significant negative impact on your credit score.',
    score_factor_tip:
      'Satisfy all collection accounts and pay all other accounts on time each month.  The impact that negative items such as collections accounts have on your credit score will diminish over time.',
  },
  {
    code_type: 'Negative',
    factor_code: '97',
    short_form_description: 'You have too few credit accounts',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score.  Your credit file does not have enough credit behavior information about your loans.  A mix of different types of open and active credit accounts can have a positive impact on your credit score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Negative',
    factor_code: '98',
    short_form_description: 'There is a bankruptcy on your credit report',
    long_form_description:
      'Bankruptcy is a proven indicator of risk with future payments and causes a significant drop to your credit score over an extended period of time.',
    score_factor_tip:
      'Make all future payments on time.  The impact on your credit score from the bankruptcy will diminish over time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P04',
    short_form_description:
      'The balances on your accounts are not too high compared to loan limits',
    long_form_description:
      'Your balances are not too high compared to the loan amounts, which causes your score to improve.',
    score_factor_tip:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P05',
    short_form_description:
      'There are no or only a few recent delinquencies on your accounts',
    long_form_description:
      'A delinquency is a payment that was made 30 or more days late. You have had no or very few delinquencies recently which has caused your score to improve.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important for maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P06',
    short_form_description:
      'You have few or no accounts that were opened recently',
    long_form_description:
      'None or only a few of your accounts were recently opened. As a result, your history of credit management performance is enough to demonstrate responsible behavior.',
    score_factor_tip:
      'Keep using your existing credit responsibly and make your payments on time. Your credit score will benefit as you make payments on time and manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs and avoid applying for more credit than you need.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P07',
    short_form_description:
      'You have either no or few delinquent or derogatory accounts',
    long_form_description:
      'Paying your bills on time improves your score. You have paid all or nearly all of your bills on time.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P08',
    short_form_description:
      'One or more of your accounts were paid on time in recent months',
    long_form_description:
      'Paying your bills on time improves your score. Recently at least one of your accounts was paid on time.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P09',
    short_form_description:
      'None of your accounts have a severe delinquency or a derogatory status',
    long_form_description:
      'Paying your bills on time improves your score. You have paid all your accounts on time or no more than 30 days late.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P10',
    short_form_description:
      'One or more of your accounts have been paid on time',
    long_form_description:
      'Paying your bills on time improves your score. At least one of your accounts has no late payments.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P11',
    short_form_description:
      'You have few or no accounts with delinquent or derogatory balances',
    long_form_description:
      'Paying your bills on time improves your score. At most, only a small amount of your balances is currently late.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P12',
    short_form_description:
      'The date that you opened your oldest account is not too recent',
    long_form_description:
      'Your oldest account was not opened too recently. As a result, your history of credit management is enough to demonstrate responsible behavior which has improved your score.',
    score_factor_tip:
      "Don't open more accounts than you actually need. Research shows that new accounts indicate greater risk. Your score will benefit as your accounts get older.",
  },
  {
    code_type: 'Positive',
    factor_code: 'P13',
    short_form_description: 'Your most recently opened account is not too new',
    long_form_description:
      'Your newest account was not opened too recently. As a result, your history of credit management is enough to demonstrate responsible behavior which has improved your score.',
    score_factor_tip:
      "Don't open more accounts than you actually need. Research shows that new accounts indicate greater risk. Your score will benefit as your accounts get older.",
  },
  {
    code_type: 'Positive',
    factor_code: 'P14',
    short_form_description:
      'Your credit file contains enough information about your use of credit',
    long_form_description:
      'A credit file with sufficient accounts and credit history reflects more experience in handling credit. More experience can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P15',
    short_form_description:
      'None of your accounts have a recent delinquency or a derogatory status',
    long_form_description:
      'A delinquency or derogatory is a payment that was made at least 30 or more days late. Recently you have paid all of your accounts on time which has caused your score to improve.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P16',
    short_form_description:
      'The total of all balances on your open accounts is not too high',
    long_form_description:
      'The total of your balances on your open accounts, compared to the loan amounts, is not too high which has caused your score to improve.',
    score_factor_tip:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P17',
    short_form_description:
      'Balances on prior delinquent accounts not too high compared to loan amts',
    long_form_description:
      'Keeping low balances and paying your accounts on time can improve your score. The balances on accounts, that were previously paid late, are now low compared to the loan amount or credit limit.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P18',
    short_form_description:
      'Total of balances on accounts never late not too high compared to loan amts',
    long_form_description:
      'Your balances on loans that you have paid on time, compared to the loan amounts, are not too high which has caused your score to improve.',
    score_factor_tip:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P21',
    short_form_description: 'No open accounts in your credit file',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. Because you have no open accounts, your credit file does not contain enough information about your use of credit. A mix of different types of open and active credit accounts can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P22',
    short_form_description: 'No recently reported account information',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. Because you have no open accounts, your credit file does not contain enough information about your use of credit. A mix of different types of open and active credit accounts can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P23',
    short_form_description: 'Lack of sufficient relevant account information',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. Because you have no open accounts, your credit file does not contain enough information about your use of credit. A mix of different types of open and active credit accounts can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P29',
    short_form_description:
      'Few or none of your open bankcard or revolving accounts has a balance',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Keeping low balances can improve your score. The balances on your bankcard and revolving accounts are low.',
    score_factor_tip:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P30',
    short_form_description:
      'One or more of your bankcard or revolving accounts has a high limit',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Having bankcard or revolving accounts with high credit limits indicates that you have high availability of credit, improving your score.',
    score_factor_tip:
      'Keep using your existing credit responsibly. Your credit score will benefit as you manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs and avoid applying for more credit than you need.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P31',
    short_form_description:
      'Few or none of your bankcard or revolving accounts was opened recently',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. None or only a few of your bankcard or revolving accounts were recently opened. As a result, your history of credit management is enough to demonstrate responsible behavior.',
    score_factor_tip:
      'Keep using your existing credit responsibly and make your payments on time. Your credit score will benefit as you make payments on time and manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs and avoid applying for more credit than you need.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P32',
    short_form_description:
      'Balances on bankcard or revolving accounts not too high compared to limits',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Your balances on bankcard or revolving accounts are not too high compared to the credit limit amounts, which causes your score to improve.',
    score_factor_tip:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P33',
    short_form_description:
      'No severe delinquency/derogatory status on bankcard or revolving accounts',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Paying your bills on time improves your score. You have paid all your bankcard or revolving accounts on time or no more than 30 days late.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P34',
    short_form_description:
      'Total of all balances on bankcard or revolving accounts is not too high',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. The total of your balances on your open bankcard or revolving accounts, compared to the credit limit amounts, is not too high which has caused your score to improve.',
    score_factor_tip:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P35',
    short_form_description:
      'Your highest bankcard or revolving account balance is not too high',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. The highest of your balances on your open bankcard or revolving accounts is not too high which has caused your score to improve.',
    score_factor_tip:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P36',
    short_form_description:
      'Largest credit limit on open bankcard or revolving accounts is not too low',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Having bankcard or revolving accounts with high credit limits indicates that you have high availability of credit, improving your score.',
    score_factor_tip:
      'Keep using your existing credit responsibly. Your credit score will benefit as you manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs and avoid applying for more credit than you need.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P39',
    short_form_description:
      'Available credit on open bankcard or revolving accounts is not too low',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. You have high available credit on bankcard or revolving accounts which has caused your score to improve.',
    score_factor_tip:
      'Keep using your existing credit responsibly. Your credit score will benefit as you manage the accounts in a responsible fashion. Manage your credit wisely by planning ahead for your credit needs and avoid applying for more credit than you need.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P40',
    short_form_description:
      'Date your oldest bankcard or revolving account opened is not too recent',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Your oldest bankcard or revolving account was not opened too recently. As a result, your history of credit management is enough to demonstrate responsible behavior which has improved your score.',
    score_factor_tip:
      "Don't open more accounts than you actually need. Research shows that new accounts indicate greater risk. Your score will benefit as your accounts get older.",
  },
  {
    code_type: 'Positive',
    factor_code: 'P42',
    short_form_description:
      'Date your newest bankcard or revolving account opened is not too recent',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Your newest bankcard or revolving account was not opened too recently. As a result, your history of credit management is enough to demonstrate responsible behavior which has improved your score.',
    score_factor_tip:
      "Don't open more accounts than you actually need. Research shows that new accounts indicate greater risk. Your score will benefit as your accounts get older.",
  },
  {
    code_type: 'Positive',
    factor_code: 'P43',
    short_form_description:
      'Credit file has enough history on your use of bankcard/revolving accounts',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. A credit file with sufficient accounts and credit history, including bankcard or revolving accounts, reflects more experience in handling credit. More experience can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P44',
    short_form_description:
      'Few or no bankcard or revolving accounts with delinquent/derogatory status',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Paying your bills on time improves your score. You have paid all your bankcard or revolving accounts on time or no more than 30 days late.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P45',
    short_form_description:
      'Few or no bankcard/revolving accounts with delinquent/derogatory balances',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. Paying your bills on time improves your score. At most, only a small amount of your bankcard or revolving balances are currently late.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P47',
    short_form_description:
      'No open bankcard or revolving accounts in your credit file',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. Because you have no open bankcard or revolving accounts, your credit file does not contain enough information about your use of credit. A mix of different types of open and active credit accounts can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P48',
    short_form_description:
      'No bankcard or revolving recently reported account information',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. Because you have no open bankcard or revolving accounts, your credit file does not contain enough information about your use of credit. A mix of different types of open and active credit accounts can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P49',
    short_form_description:
      'Lack of sufficient relevant bankcard or revolving account information',
    long_form_description:
      'Bankcard accounts include credit cards and charge cards from a bank and are frequently revolving accounts. Revolving accounts allow you to carry a balance and your monthly payment will vary, based on the amount of your balance. The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. Because you have no open bankcard or revolving accounts, your credit file does not contain enough information about your use of credit. A mix of different types of open and active credit accounts can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P50',
    short_form_description:
      'No open retail revolving accounts in your credit file',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including retail revolving accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P52',
    short_form_description: 'No open home equity loans in your credit file',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including home equity accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P53',
    short_form_description:
      'No real estate accounts with severe delinquency or derogatory status',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. Paying your bills on time improves your score. You have paid all your real estate accounts on time or no more than 30 days late.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P54',
    short_form_description:
      'Amount of balance paid down on open real estate accounts is not too low',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. The amount that has been paid down on your open real estate accounts is high. Paying down a high amount of your real estate loans increases your score.',
    score_factor_tip:
      'As monthly real estate payments are made, a portion of the outstanding principal balance is reduced, benefitting your score. Whenever possible, further pay down balances on your real estate accounts. Over time this will also have a positive impact on your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P55',
    short_form_description:
      'Open real estate account balances not too high compared to loan amounts',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. Your balances on real estate accounts are not too high compared to the original loan amounts, which causes your score to improve.',
    score_factor_tip:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P57',
    short_form_description:
      'Few or no real estate accounts with delinquent or derogatory payment status',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. Paying your bills on time improves your score. You have paid all your real estate loans on time or no more than 30 days late.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P58',
    short_form_description:
      'The total of all balances on open real estate accounts is not too high',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. Your balances on real estate loans, compared to the original loan amounts, are not too high which has caused your score to improve.',
    score_factor_tip:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P61',
    short_form_description: 'No open real estate accounts in your credit file',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including real estate accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P62',
    short_form_description:
      'No recently reported real estate account information',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including real estate accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P63',
    short_form_description:
      'Lack of sufficient relevant real estate account information',
    long_form_description:
      'A real estate loan can be a first mortgage, a home equity loan, or home equity line of credit. The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including real estate accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P64',
    short_form_description:
      'No open first mortgage accounts in your credit file',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including first mortgage accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P65',
    short_form_description:
      'Lack of sufficient relevant first mortgage account information',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including first mortgage accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P66',
    short_form_description:
      'Balances on open auto accounts are not too high compared to loan amounts',
    long_form_description:
      'Your balances on auto accounts are not too high compared to the original loan amounts, which causes your score to improve.',
    score_factor_tip:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P68',
    short_form_description: 'No open auto accounts in your credit file',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including auto accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P69',
    short_form_description:
      'Lack of sufficient relevant auto account information',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including auto accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P70',
    short_form_description:
      'No open personal installment loans in your credit file',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including personal installment accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P71',
    short_form_description:
      'One or more of your installment accounts has been paid on time',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. Paying your bills on time improves your score. At least one of your installment accounts was paid on time.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P72',
    short_form_description:
      'Few or no installment accounts with delinquent or derogatory payment status',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. Paying your bills on time improves your score. You have paid all your installment loans on time or no more than 30 days late.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P73',
    short_form_description:
      'No installment accounts with a severe delinquency or derogatory status',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. Paying your bills on time improves your score. You have paid all your installment accounts on time or no more than 30 days late.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P74',
    short_form_description:
      'Amount of balance paid down on open installment accounts is not too low',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. The amount that has been paid down on your open installment accounts is high. Paying down a high amount of your installment loans increases your score.',
    score_factor_tip:
      'As monthly installment account payments are made, a portion of the outstanding principal balance is reduced, benefitting your score. Whenever possible, further pay down balances on your accounts. Over time this will also have a positive impact on your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P75',
    short_form_description:
      'Your most recently opened installment account is not too new',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. Your newest installment account was not opened too recently. As a result, your history of credit management is enough to demonstrate responsible behavior which has improved your score.',
    score_factor_tip:
      "Don't open more accounts than you actually need. Research shows that new accounts indicate greater risk. Your score will benefit as your accounts get older.",
  },
  {
    code_type: 'Positive',
    factor_code: 'P76',
    short_form_description:
      'Your credit file has enough history on your use of installment loans',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. A credit file with sufficient accounts and credit history, including installment loans, reflects more experience in handling credit. More experience can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P77',
    short_form_description:
      'Newest delinquent/derogatory status on installment accounts not too recent',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. You have an installment account that had a late payment or on which a lender has reported a derogatory status. However, your credit file shows that this event did not occur too recently, having some positive impact on your score.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important to maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P78',
    short_form_description:
      'Installment account balances not too high compared to loan amounts',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. Your balances on installment accounts are not too high compared to the original loan amounts, which causes your score to improve.',
    score_factor_tip:
      'Keep low balances on your accounts; this will benefit your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P79',
    short_form_description:
      'You have few or no recent delinquencies on your installment accounts',
    long_form_description:
      'An installment account is one with a fixed monthly payment for the life of the loan. Auto loans and student loans are common examples of installment loans. A delinquency is a payment that was made 30 or more days late. You have had no or very few delinquencies recently on your installment accounts, which has caused your score to improve.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important for maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P81',
    short_form_description: 'No open installment accounts in your credit file',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including installment accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P83',
    short_form_description:
      'Lack of sufficient relevant installment account information',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including installment accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P85',
    short_form_description:
      'You have few or no inquiries on your credit report',
    long_form_description:
      'If a lender runs a credit check when you apply for credit, an inquiry is reported to the credit bureaus. This can lower your score a small amount, typically by 10 to 20 points. The VantageScore credit score model takes rate shopping, e.g., for a mortgage or car loan, into consideration. All inquiries for mortgages, auto loans and major credit cards that appear in your credit file within a 14-day window are counted as a single inquiry. Another time inquiries never count against your score is when you check your own credit or obtain your own score. You have no inquiries or a low number of inquiries on your credit report, which increases your score.',
    score_factor_tip:
      'Apply for credit only when you need it. If you are approved for credit, the small score drop from making an inquiry will disappear within a short time and the score will quickly benefit if you make on-time payments and manage your new account in a responsible fashion.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P86',
    short_form_description:
      'You have few or no derogatory public records on your credit report',
    long_form_description:
      'Public records include information filed or recorded by local, state, federal or other government agencies that is available to the general public. The types of public records that can affect your score include legal judgments against you and tax liens levied by a government authority. You have few or no public records on your credit report, which increases your score.',
    score_factor_tip:
      'Pay all bills on-time and satisfy all judgments. The impact that negative items such as public records have on your credit score will diminish over time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P87',
    short_form_description:
      'You have few or no unsatisfied public records on your credit report',
    long_form_description:
      'Public records include information filed or recorded by local, state, federal or other government agencies that is available to the general public. The types of public records that can affect your score include legal judgments against you and tax liens levied by a government authority. You have few or no public records on your credit report, which increases your score.',
    score_factor_tip:
      'Pay all bills on-time and satisfy all judgments. The impact that negative items such as public records have on your credit score will diminish over time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P88',
    short_form_description:
      'You have no recent derogatory public records on your credit report',
    long_form_description:
      'Public records include information filed or recorded by local, state, federal or other government agencies that is available to the general public. The types of public records that can affect your score include legal judgments against you and tax liens levied by a government authority. You have few or no public records on your credit report, which increases your score.',
    score_factor_tip:
      'Pay all bills on-time and satisfy all judgments. The impact that negative items such as public records have on your credit score will diminish over time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P90',
    short_form_description: 'You have one or more discharged bankruptcies',
    long_form_description:
      'You have one or more bankruptcies on your credit report. However, they have been discharged.',
    score_factor_tip:
      'Make all future payments on time. The impact on your credit score from the bankruptcy will diminish over time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P92',
    short_form_description: 'No open student loan accounts in your credit file',
    long_form_description:
      'The VantageScore credit score model relies on information in your credit files at the three national credit reporting companies (Equifax, Experian and TransUnion) to generate your score. A mix of different types of open and active credit accounts, including student loan accounts, can have a positive impact on your score.',
    score_factor_tip:
      'Maintaining open and active credit accounts in good standing can help improve your credit score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P93',
    short_form_description:
      'No student loan accounts with a severe delinquency or derogatory status',
    long_form_description:
      'Paying your bills on time improves your score. You have paid all your student loans on time or no more than 30 days late.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important for maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P94',
    short_form_description:
      'Amount of balance paid down on open student loan accounts is not too low',
    long_form_description:
      'The amount that has been paid down on your open student loan accounts is high. Paying down a high amount of your student loans increases your score.',
    score_factor_tip:
      'As monthly student loan account payments are made, a portion of the outstanding principal balance is reduced, benefitting your score. Whenever possible, further pay down balances on your accounts. Over time this will also have a positive impact on your score.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P95',
    short_form_description:
      'You have few or no unpaid collection agency accounts',
    long_form_description:
      'Some collection agencies report account information to credit bureaus just like lenders do. Your credit file has no or few accounts that have been sent to a collection agency and remain unpaid, which increases your score.',
    score_factor_tip:
      'Satisfy all collection accounts and pay all other accounts on time each month. The impact that negative items such as collections accounts have on your credit score will diminish over time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P96',
    short_form_description:
      'You have few or no collection agency account balances',
    long_form_description:
      'Some collection agencies report account information to credit bureaus just like lenders do. Your credit file has no or few accounts that have been sent to a collection agency and remain unpaid, which increases your score.',
    score_factor_tip:
      'Satisfy all collection accounts and pay all other accounts on time each month. The impact that negative items such as collections accounts have on your credit score will diminish over time.',
  },
  {
    code_type: 'Positive',
    factor_code: 'P98',
    short_form_description: 'There is no bankruptcy on your credit report',
    long_form_description:
      'You have no bankruptcy on your credit report, which increases your score.',
    score_factor_tip:
      'Keep paying bills on time every month since it is important for maintaining a good credit score. If you remain behind with any payments, bring them current as soon as possible, and then make future payments on time. Over time, this will have a positive impact on your score.',
  },
];
