import { DataTypes, Model } from 'sequelize';

class DisputeReason extends Model {}

const schema = (sequelize: any) => {
  return DisputeReason.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        type: DataTypes.STRING(),
        allowNull: false,
      },
      description: {
        type: DataTypes.STRING(),
        allowNull: false,
      },
      isCustom: {
        type: DataTypes.BOOLEAN(),
        allowNull: false,
      },
      actApplied: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: true,
      },
      filesAttached: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: true,
      },
      meta: {
        type: DataTypes.JSON(),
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
