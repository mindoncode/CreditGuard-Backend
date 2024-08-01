import { DataTypes, Model } from 'sequelize';

class Account extends Model {}

const schema = (sequelize: any) => {
  return Account.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      creditor: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      creditorId: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      number: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      type: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      typeDetail: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      bureauCode: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      status: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      monthlyPayment: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      balance: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      termMonths: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      highCredit: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      creditLimit: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      pastDue: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      paymentStatus: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      dateOpened: {
        type: new DataTypes.DATEONLY(),
        allowNull: true,
      },
      lastReported: {
        type: new DataTypes.DATEONLY(),
        allowNull: true,
      },
      lastActive: {
        type: new DataTypes.DATEONLY(),
        allowNull: true,
      },
      lastPayment: {
        type: new DataTypes.DATEONLY(),
        allowNull: true,
      },
      comments: {
        type: new DataTypes.TEXT(),
        allowNull: true,
      },
      paymentHistory: {
        type: new DataTypes.ARRAY(DataTypes.JSON),
        allowNull: true,
      },
      remarks: {
        type: new DataTypes.STRING(),
        defaultValue: 'None',
      },
      bureau: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      reportId: {
        type: DataTypes.INTEGER(),
        allowNull: false,
        references: {
          model: 'reports',
          key: 'id',
        },
      },
    },
    {
      timestamps: true,
      indexes: [{ fields: ['report_id'] }],
      sequelize,
    },
  );
};

export default schema;
