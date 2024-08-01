import { DataTypes, Model } from 'sequelize';

class User extends Model {}

const schema = (sequelize: any) => {
  return User.init(
    {
      id: {
        type: new DataTypes.STRING(),
        primaryKey: true,
        unique: true,
      },
      firstName: {
        type: new DataTypes.STRING(),
      },
      middleName: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      lastName: {
        type: new DataTypes.STRING(),
      },
      phone: {
        type: new DataTypes.STRING(),
        unique: true,
      },
      email: {
        type: new DataTypes.STRING(),
        unique: true,
      },
      ssn: {
        type: new DataTypes.STRING(),
        unique: false,
      },
      birthDate: {
        type: new DataTypes.DATEONLY(),
      },
      gender: {
        type: new DataTypes.STRING(),
      },
      allowSmsAlerts: {
        type: new DataTypes.BOOLEAN(),
        defaultValue: false,
      },
      allowMarketingEmails: {
        type: new DataTypes.BOOLEAN(),
        defaultValue: true,
      },
      grossIncome: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      stripeId: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      bitdefenderId: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      bitdefenderStatus: {
        type: new DataTypes.STRING(),
        defaultValue: 'not-created',
      },
      bitdefenderSubscriptionStatus: {
        type: new DataTypes.STRING(),
        defaultValue: 'not-subscribed',
      },
      identityIqStatus: {
        type: new DataTypes.STRING(),
        defaultValue: 'not-created',
      },
      identityIqSubscriptionStatus: {
        type: new DataTypes.STRING(),
        defaultValue: 'not-subscribed',
      },
      bureauCredentials: {
        type: new DataTypes.ARRAY(DataTypes.JSON),
        allowNull: false,
        defaultValue: [],
      },
    },
    {
      timestamps: true,
      sequelize,
    },
  );
};

export default schema;
