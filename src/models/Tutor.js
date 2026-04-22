const { DataTypes } = require("sequelize");

const definirTutorGBD = (sequelizeGBD) =>
  sequelizeGBD.define(
    "TutorGBD",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      nome: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      telefone: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
    },
    {
      tableName: "tutores",
      timestamps: false,
    },
  );

module.exports = {
  definirTutorGBD,
};
