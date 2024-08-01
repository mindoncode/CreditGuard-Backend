import { Sequelize } from 'sequelize';

import config from '../config';
import accountSchema from '../models/schemas/account';
import addressSchema from '../models/schemas/address';
import creditorSchema from '../models/schemas/creditor';
import creditScoreSchema from '../models/schemas/creditScore';
import customerStatementSchema from '../models/schemas/customerStatement';
import disputeSchema from '../models/schemas/dispute';
import disputeAccountSchema from '../models/schemas/disputeAccount';
import disputeLetterSchema from '../models/schemas/disputeLetter';
import disputeReasonSchema from '../models/schemas/disputeReason';
import disputeRoundSchema from '../models/schemas/disputeRound';
import fileSchema from '../models/schemas/file';
import inquirySchema from '../models/schemas/inquiry';
import personalInformationSchema from '../models/schemas/personalInformation';
import protectionLevelSchema from '../models/schemas/protectionLevel';
import reportSchema from '../models/schemas/report';
import reportAlertSchema from '../models/schemas/reportAlert';
import subscriptionSchema from '../models/schemas/subscription';
import summarySchema from '../models/schemas/summary';
import userSchema from '../models/schemas/user';

export class SequelizeConnectionBuilder {
  public static sequelize: Sequelize;

  public static models: { [modeName: string]: any };

  public static async initSequelize(): Promise<Sequelize> {
    // re-use the sequelize instance across invocations to improve performance
    if (!this.sequelize) {
      const { database, username, password, options } = config.database;

      const sequelize = new Sequelize(database, username, password, options);

      const accountModel = accountSchema(sequelize);
      const addressModel = addressSchema(sequelize);
      const creditorModel = creditorSchema(sequelize);
      const creditScoreModel = creditScoreSchema(sequelize);
      const customerStatementModel = customerStatementSchema(sequelize);
      const disputeModel = disputeSchema(sequelize);
      const disputeReasonModel = disputeReasonSchema(sequelize);
      const disputeAccountModel = disputeAccountSchema(sequelize);
      const disputeRoundModel = disputeRoundSchema(sequelize);
      const disputeLetterModel = disputeLetterSchema(sequelize);
      const fileModel = fileSchema(sequelize);
      const inquiryModel = inquirySchema(sequelize);
      const personalInformationModel = personalInformationSchema(sequelize);
      const protectionLevelModel = protectionLevelSchema(sequelize);
      const reportAlertModel = reportAlertSchema(sequelize);
      const reportModel = reportSchema(sequelize);
      const subscriptionModel = subscriptionSchema(sequelize);
      const summaryModel = summarySchema(sequelize);
      const userModel = userSchema(sequelize);

      // User relationships
      userModel.hasMany(addressModel, {
        foreignKey: 'userId',
        as: 'addresses',
      });
      addressModel.belongsTo(userModel, {
        foreignKey: 'userId',
        as: 'user',
      });
      userModel.hasOne(subscriptionModel, {
        foreignKey: 'userId',
        as: 'subscription',
      });
      subscriptionModel.belongsTo(userModel, {
        foreignKey: 'userId',
        as: 'user',
      });
      userModel.hasOne(protectionLevelModel, {
        foreignKey: 'userId',
        as: 'protection-level',
      });
      protectionLevelModel.belongsTo(userModel, {
        foreignKey: 'userId',
        as: 'user',
      });
      userModel.hasMany(reportModel, {
        foreignKey: 'userId',
        as: 'reports',
      });
      reportModel.belongsTo(userModel, {
        foreignKey: 'userId',
        as: 'user',
      });
      userModel.hasMany(disputeModel, {
        foreignKey: 'userId',
        as: 'disputes',
      });
      disputeModel.belongsTo(userModel, {
        foreignKey: 'userId',
        as: 'user',
      });
      userModel.hasMany(fileModel, {
        foreignKey: 'userId',
        as: 'files',
      });
      fileModel.belongsTo(userModel, {
        foreignKey: 'userId',
        as: 'user',
      });

      // Report relationships
      reportModel.hasMany(accountModel, {
        foreignKey: 'reportId',
        as: 'accounts',
      });
      accountModel.belongsTo(reportModel, {
        foreignKey: 'reportId',
        as: 'report',
      });
      reportModel.hasMany(creditScoreModel, {
        foreignKey: 'reportId',
        as: 'creditScores',
      });
      creditScoreModel.belongsTo(reportModel, {
        foreignKey: 'reportId',
        as: 'report',
      });
      reportModel.hasMany(customerStatementModel, {
        foreignKey: 'reportId',
        as: 'customerStatements',
      });
      customerStatementModel.belongsTo(reportModel, {
        foreignKey: 'reportId',
        as: 'report',
      });
      reportModel.hasMany(inquiryModel, {
        foreignKey: 'reportId',
        as: 'inquiries',
      });
      inquiryModel.belongsTo(reportModel, {
        foreignKey: 'reportId',
        as: 'report',
      });
      reportModel.hasMany(summaryModel, {
        foreignKey: 'reportId',
        as: 'summaries',
      });
      summaryModel.belongsTo(reportModel, {
        foreignKey: 'reportId',
        as: 'report',
      });
      reportModel.hasMany(personalInformationModel, {
        foreignKey: 'reportId',
        as: 'personalInformation',
      });
      personalInformationModel.belongsTo(reportModel, {
        foreignKey: 'reportId',
        as: 'report',
      });
      reportModel.hasMany(creditorModel, {
        foreignKey: 'reportId',
        as: 'creditors',
      });
      creditorModel.belongsTo(reportModel, {
        foreignKey: 'reportId',
        as: 'report',
      });
      reportModel.hasMany(reportAlertModel, {
        foreignKey: 'reportId',
        as: 'reportAlerts',
      });
      reportAlertModel.belongsTo(reportModel, {
        foreignKey: 'reportId',
        as: 'report',
      });

      // Dispute relationships
      disputeModel.hasMany(disputeReasonModel, {
        foreignKey: 'disputeId',
        as: 'disputeReasons',
      });
      disputeReasonModel.belongsTo(disputeModel, {
        foreignKey: 'disputeId',
        as: 'dispute',
      });
      disputeReasonModel.hasMany(disputeAccountModel, {
        foreignKey: 'disputeReasonId',
        as: 'disputeAccounts',
      });
      disputeAccountModel.belongsTo(disputeReasonModel, {
        foreignKey: 'disputeReasonId',
        as: 'disputeReason',
      });
      disputeModel.hasMany(disputeRoundModel, {
        foreignKey: 'disputeId',
        as: 'disputeRounds',
      });
      disputeRoundModel.belongsTo(disputeModel, {
        foreignKey: 'disputeId',
        as: 'dispute',
      });
      disputeRoundModel.hasMany(disputeLetterModel, {
        foreignKey: 'disputeRoundId',
        as: 'disputeLetter',
      });
      disputeLetterModel.belongsTo(disputeRoundModel, {
        foreignKey: 'disputeRoundId',
        as: 'disputeRound',
      });

      const models = {
        Account: accountModel,
        Address: addressModel,
        Creditor: creditorModel,
        CreditScore: creditScoreModel,
        CustomerStatement: customerStatementModel,
        Dispute: disputeModel,
        DisputeReason: disputeReasonModel,
        DisputeAccount: disputeAccountModel,
        DisputeRound: disputeRoundModel,
        DisputeLetter: disputeLetterModel,
        File: fileModel,
        Inquiry: inquiryModel,
        PersonalInformation: personalInformationModel,
        ProtectionLevel: protectionLevelModel,
        ReportAlert: reportAlertModel,
        Report: reportModel,
        Subscription: subscriptionModel,
        Summary: summaryModel,
        User: userModel,
      };

      try {
        await sequelize.authenticate();
        // await sequelize.sync({ alter: true });
      } catch (error) {
        console.error('Unable to connect to the database:', error);
      }

      this.sequelize = sequelize;
      this.models = models;
    } else {
      // restart connection pool to ensure connections are not re-used across invocations
      this.sequelize.connectionManager.initPools();

      // restore `getConnection()` if it has been overwritten by `close()`
      // eslint-disable-next-line no-prototype-builtins
      if (this.sequelize.connectionManager.hasOwnProperty('getConnection')) {
        // @ts-ignore
        delete this.sequelize.connectionManager.getConnection;
      }
    }

    return this.sequelize;
  }
}
