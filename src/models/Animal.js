const { DataTypes } = require("sequelize");

const definirAnimalGBD = (sequelizeGBD) =>
  sequelizeGBD.define(
    "AnimalGBD",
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
      especie: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      raca: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      data_nascimento: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      tutor_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "animais",
      timestamps: false,
    },
  );

module.exports = {
  definirAnimalGBD,
};
