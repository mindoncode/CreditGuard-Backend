import { DataTypes, Model } from 'sequelize';

class ReportAlert extends Model {}

const schema = (sequelize: any) => {
  return ReportAlert.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      bureau: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      alertType: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      action: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      message: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      meta: {
        type: DataTypes.JSON(),
        allowNull: true,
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
