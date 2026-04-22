const { criarAplicacaoGBD } = require("./app");
const { configuracaoAmbienteGBD } = require("./config/env");
const { testarConexaoPgGBD, testarConexaoOrmGBD } = require("../db");

const portaAplicacaoGBD = configuracaoAmbienteGBD.portaAplicacao;

const informarServidorAtivoGBD = () => {
  console.log(
    `Servidor iniciado na porta ${portaAplicacaoGBD}. API pronta para testes.`,
  );
};

const obterMensagemErroInicializacaoGBD = (erroGBD) => {
  if (erroGBD?.code === "ECONNREFUSED") {
    const portaBancoGBD = configuracaoAmbienteGBD.banco.port;
    const hostBancoGBD = configuracaoAmbienteGBD.banco.host;

    return (
      `Nao foi possivel conectar ao PostgreSQL em ${hostBancoGBD}:${portaBancoGBD}. ` +
      "Verifique se o banco esta ligado, se a porta esta correta e se o servidor aceita conexoes."
    );
  }

  if (Array.isArray(erroGBD?.errors) && erroGBD.errors.length > 0) {
    const primeiroErroGBD = erroGBD.errors[0];

    if (primeiroErroGBD?.code === "ECONNREFUSED") {
      const portaBancoGBD = configuracaoAmbienteGBD.banco.port;
      const hostBancoGBD = configuracaoAmbienteGBD.banco.host;

      return (
        `Nao foi possivel conectar ao PostgreSQL em ${hostBancoGBD}:${portaBancoGBD}. ` +
        "Verifique se o banco esta ligado, se a porta esta correta e se o servidor aceita conexoes."
      );
    }

    if (primeiroErroGBD?.message) {
      return primeiroErroGBD.message;
    }
  }

  if (erroGBD?.message) {
    return erroGBD.message;
  }

  return "Erro desconhecido ao iniciar a aplicacao.";
};

const encerrarAplicacaoComErroGBD = (erroGBD) => {
  console.error(
    "Falha ao iniciar a aplicacao:",
    obterMensagemErroInicializacaoGBD(erroGBD),
  );
  process.exit(1);
};

const iniciarServidorGBD = async () => {
  await testarConexaoPgGBD();
  await testarConexaoOrmGBD();

  const appGBD = criarAplicacaoGBD();

  appGBD.listen(portaAplicacaoGBD, informarServidorAtivoGBD);
};

iniciarServidorGBD().catch(encerrarAplicacaoComErroGBD);
