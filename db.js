const { Pool } = require("pg");
const { Sequelize } = require("sequelize");
const { configuracaoAmbienteGBD } = require("./src/config/env");

const configuracaoBancoGBD = {
  host: configuracaoAmbienteGBD.banco.host,
  port: configuracaoAmbienteGBD.banco.port,
  user: configuracaoAmbienteGBD.banco.user,
  password: configuracaoAmbienteGBD.banco.password,
  database: configuracaoAmbienteGBD.banco.database,
};

const poolGBD = new Pool(configuracaoBancoGBD);

const sequelizeGBD = new Sequelize(
  configuracaoBancoGBD.database,
  configuracaoBancoGBD.user,
  configuracaoBancoGBD.password,
  {
    host: configuracaoBancoGBD.host,
    port: configuracaoBancoGBD.port,
    dialect: "postgres",
    logging: false,
  },
);

const testarConexaoPgGBD = async () => {
  await poolGBD.query("SELECT 1");
};

const testarConexaoOrmGBD = async () => {
  await sequelizeGBD.authenticate();
};

module.exports = {
  configuracaoBancoGBD,
  poolGBD,
  sequelizeGBD,
  testarConexaoPgGBD,
  testarConexaoOrmGBD,
};
