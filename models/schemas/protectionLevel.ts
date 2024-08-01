import { DataTypes, Model } from 'sequelize';

class ProtectionLevel extends Model {}

const schema = (sequelize: any) => {
  return ProtectionLevel.init(
    {
      userId: {
        type: DataTypes.STRING(),
        allowNull: false,
        // unique: true, // user will have only one protection-level
        primaryKey: true,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      familyMembers: {
        type: new DataTypes.STRING(),
        allowNull: false,
        defaultValue: '',
      },
      goals: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
        defaultValue: [],
      },
      identityMonitoring: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
        defaultValue: [],
      },
      fraudProtection: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
        defaultValue: [],
      },
      malwareAndVpn: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
        defaultValue: [],
      },
      actionPlan: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
        defaultValue: [],
      },
      emails: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
        defaultValue: [],
      },
      phoneNumbers: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
        defaultValue: [],
      },
      medicalIds: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
        defaultValue: [],
      },
      bankAccounts: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
        defaultValue: [],
      },
      drivingLicences: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
        defaultValue: [],
      },
      passports: {
        type: new DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
        defaultValue: [],
      },
      family: {
        type: new DataTypes.ARRAY(DataTypes.JSON),
        allowNull: false,
        defaultValue: [],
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
