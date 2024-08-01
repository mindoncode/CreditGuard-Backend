import { DataTypes, Model } from 'sequelize';

class File extends Model {}

const schema = (sequelize: any) => {
  return File.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING(),
      },
      type: {
        type: DataTypes.STRING(),
      },
      key: {
        type: DataTypes.STRING(),
      },
      meta: {
        type: DataTypes.JSON(),
        allowNull: true,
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
      paranoid: true,
      indexes: [{ fields: ['user_id'] }],
      sequelize,
    },
  );
};

export default schema;
