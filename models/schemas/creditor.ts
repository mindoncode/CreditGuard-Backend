import { DataTypes, Model } from 'sequelize';

class Creditor extends Model {}

const schema = (sequelize: any) => {
  return Creditor.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      address: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      phone: {
        type: new DataTypes.STRING(),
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
