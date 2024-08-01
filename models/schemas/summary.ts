import { DataTypes, Model } from 'sequelize';

class Summary extends Model {}

const schema = (sequelize: any) => {
  return Summary.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      totalAccounts: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      openAccounts: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      closedAccounts: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      delinquentAccounts: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      derogatoryAccounts: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      collection: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      balance: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      payments: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      publicRecords: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      inquiries: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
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
