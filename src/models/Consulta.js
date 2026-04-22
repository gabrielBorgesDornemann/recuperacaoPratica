const { DataTypes } = require("sequelize");

const definirConsultaGBD = (sequelizeGBD) =>
  sequelizeGBD.define(
    "ConsultaGBD",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      animal_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      data_consulta: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      motivo: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      diagnostico: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      veterinario: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
    },
    {
      tableName: "consultas",
      timestamps: false,
    },
  );

module.exports = {
  definirConsultaGBD,
};
