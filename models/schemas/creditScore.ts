import { DataTypes, Model } from 'sequelize';

class CreditScore extends Model {}

const schema = (sequelize: any) => {
  return CreditScore.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      score: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      minScore: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      maxScore: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      lenderRank: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      riskFactor: {
        type: new DataTypes.TEXT(),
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
