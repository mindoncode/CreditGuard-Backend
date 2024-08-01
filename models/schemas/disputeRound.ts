import { DataTypes, Model } from 'sequelize';

class DisputeRound extends Model {}

const schema = (sequelize: any) => {
  return DisputeRound.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      round: {
        type: DataTypes.INTEGER(),
        allowNull: false,
      },
      status: {
        type: new DataTypes.STRING(),
        allowNull: false,
        defaultValue: 'Created',
      },
      lettersSent: {
        type: new DataTypes.ARRAY(DataTypes.JSON),
        allowNull: true,
      },
      disputeId: {
        type: DataTypes.INTEGER(),
        allowNull: false,
        references: {
          model: 'disputes',
          key: 'id',
        },
      },
    },
    {
      timestamps: true,
      indexes: [{ fields: ['dispute_id'] }],
      sequelize,
    },
  );
};

export default schema;
