import { DataTypes, Model } from 'sequelize';

class DisputeAccount extends Model {}

const schema = (sequelize: any) => {
  return DisputeAccount.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      creditorId: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      number: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      bureau: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      status: {
        type: new DataTypes.STRING(),
        allowNull: false,
        defaultValue: 'Negative',
      },
      disputeReasonId: {
        type: DataTypes.INTEGER(),
        allowNull: false,
        references: {
          model: 'dispute_reasons',
          key: 'id',
        },
      },
    },
    {
      timestamps: true,
      indexes: [{ fields: ['dispute_reason_id'] }],
      sequelize,
    },
  );
};

export default schema;
