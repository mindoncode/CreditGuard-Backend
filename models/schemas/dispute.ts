import { DataTypes, Model } from 'sequelize';

class Dispute extends Model {}

const schema = (sequelize: any) => {
  return Dispute.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      userId: {
        type: DataTypes.STRING(),
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
      },
    },
    {
      timestamps: true,
      indexes: [{ fields: ['user_id'] }],
      sequelize,
    },
  );
};

export default schema;
