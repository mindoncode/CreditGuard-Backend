import { DataTypes, Model } from 'sequelize';

class Inquiry extends Model {}

const schema = (sequelize: any) => {
  return Inquiry.init(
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
      type: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      date: {
        type: new DataTypes.DATEONLY(),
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
