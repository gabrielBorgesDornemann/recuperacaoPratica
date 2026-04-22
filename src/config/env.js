require("dotenv").config({ quiet: true });

const obterVariavelObrigatoriaGBD = (nomeVariavelGBD) => {
  const valorGBD = process.env[nomeVariavelGBD];

  if (!valorGBD || !String(valorGBD).trim()) {
    throw new Error(
      `A variavel de ambiente ${nomeVariavelGBD} e obrigatoria e nao foi definida.`,
    );
  }

  return String(valorGBD).trim();
};

const obterNumeroPositivoGBD = (valorGBD, nomeVariavelGBD) => {
  const numeroGBD = Number(valorGBD);

  if (!Number.isInteger(numeroGBD) || numeroGBD <= 0) {
    throw new Error(
      `A variavel de ambiente ${nomeVariavelGBD} deve ser um numero inteiro positivo.`,
    );
  }

  return numeroGBD;
};

const criarConfiguracaoAmbienteGBD = () => ({
  ambiente: process.env.NODE_ENV || "development",
  portaAplicacao: obterNumeroPositivoGBD(process.env.PORT || "3000", "PORT"),
  banco: {
    host: obterVariavelObrigatoriaGBD("DB_HOST"),
    port: obterNumeroPositivoGBD(
      obterVariavelObrigatoriaGBD("DB_PORT"),
      "DB_PORT",
    ),
    user: obterVariavelObrigatoriaGBD("DB_USER"),
    password: obterVariavelObrigatoriaGBD("DB_PASSWORD"),
    database: obterVariavelObrigatoriaGBD("DB_NAME"),
  },
});

const configuracaoAmbienteGBD = criarConfiguracaoAmbienteGBD();

module.exports = {
  configuracaoAmbienteGBD,
};
