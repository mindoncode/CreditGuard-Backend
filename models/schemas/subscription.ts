import { DataTypes, Model } from 'sequelize';

class Subscription extends Model {}

const schema = (sequelize: any) => {
  return Subscription.init(
    {
      id: {
        type: new DataTypes.STRING(),
        primaryKey: true,
      },
      status: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      currentPeriodStart: {
        type: new DataTypes.INTEGER(),
        allowNull: false,
      },
      currentPeriodEnd: {
        type: new DataTypes.INTEGER(),
        allowNull: false,
      },
      trialStart: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      trialEnd: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      cancelAt: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      canceledAt: {
        type: new DataTypes.INTEGER(),
        allowNull: true,
      },
      cancelAtPeriodEnd: {
        type: new DataTypes.BOOLEAN(),
        defaultValue: false,
      },
      priceId: {
        type: DataTypes.STRING(),
        allowNull: false,
      },
      productId: {
        type: DataTypes.STRING(),
        allowNull: false,
      },
      userId: {
        type: DataTypes.STRING(),
        allowNull: false,
        unique: true, // user will have only one subscription
        references: {
          model: 'users',
          key: 'id',
        },
      },
      data: {
        type: DataTypes.JSON(),
        allowNull: true,
      },
    },
    {
      timestamps: true,
      paranoid: true,
      indexes: [{ fields: ['user_id'] }],
      sequelize,
    },
  );
};

export default schema;
