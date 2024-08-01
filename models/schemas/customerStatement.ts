import { DataTypes, Model } from 'sequelize';

class CustomerStatement extends Model {}

const schema = (sequelize: any) => {
  return CustomerStatement.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      statement: {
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
