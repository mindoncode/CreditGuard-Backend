import { DataTypes, Model } from 'sequelize';

class DisputeLetter extends Model {}

const schema = (sequelize: any) => {
  return DisputeLetter.init(
    {
      id: {
        type: DataTypes.INTEGER(),
        primaryKey: true,
        autoIncrement: true,
      },
      uuid: {
        type: DataTypes.STRING(),
        allowNull: false,
      },
      disputeRoundId: {
        type: DataTypes.INTEGER(),
        allowNull: false,
        references: {
          model: 'dispute_rounds',
          key: 'id',
        },
      },
      bureau: {
        type: DataTypes.STRING(),
        allowNull: false,
      },
      letterTone: {
        type: DataTypes.STRING(),
        allowNull: true,
      },
      status: {
        type: new DataTypes.STRING(),
        allowNull: false,
        defaultValue: 'Requested',
      },
      letterSections: {
        type: DataTypes.JSON(),
        allowNull: true,
      },
      letter: {
        type: DataTypes.TEXT(),
        allowNull: true,
      },
      meta: {
        type: DataTypes.JSON(),
        allowNull: true,
      },
    },
    {
      timestamps: true,
      indexes: [{ fields: ['dispute_round_id'] }],
      sequelize,
    },
  );
};

export default schema;
