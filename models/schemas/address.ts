import { DataTypes, Model } from 'sequelize';

class Address extends Model {}

const schema = (sequelize: any) => {
  return Address.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      street: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      city: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      state: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      country: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      zipCode: {
        type: new DataTypes.STRING(),
        allowNull: false,
      },
      currentAddress: {
        type: new DataTypes.BOOLEAN(),
        defaultValue: true,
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
