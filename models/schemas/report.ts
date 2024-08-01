import { DataTypes, Model } from 'sequelize';

class Report extends Model {}

const schema = (sequelize: any) => {
  return Report.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING(),
        allowNull: true,
      },
      reference: {
        type: DataTypes.STRING(),
        allowNull: true,
      },
      date: {
        type: new DataTypes.DATEONLY(),
        allowNull: true,
      },
      s3Key: {
        type: DataTypes.STRING(),
        defaultValue: '',
      },
      provider: {
        type: DataTypes.STRING(),
        defaultValue: '',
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
