import { DataTypes, Model } from 'sequelize';

class PersonalInformation extends Model {}

const schema = (sequelize: any) => {
  return PersonalInformation.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      knownAs: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      former: {
        type: new DataTypes.STRING(),
        allowNull: true,
      },
      dateOfBirth: {
        type: new DataTypes.DATEONLY(),
        allowNull: true,
      },
      currentAddresses: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: true,
      },
      previousAddresses: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: true,
      },
      employers: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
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
