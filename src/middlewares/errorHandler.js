const criarErroGBD = (statusCodeGBD, mensagemGBD) => {
  const erroGBD = new Error(mensagemGBD);
  erroGBD.statusCode = statusCodeGBD;
  return erroGBD;
};

const mapearErroSequelizeGBD = (erroGBD) => {
  if (erroGBD.name === "SequelizeForeignKeyConstraintError") {
    return {
      statusCode: 409,
      mensagem:
        "Operacao bloqueada por relacionamento existente no banco de dados.",
    };
  }

  if (erroGBD.name === "SequelizeValidationError") {
    return {
      statusCode: 400,
      mensagem: erroGBD.errors[0]?.message || "Dados invalidos enviados.",
    };
  }

  if (erroGBD.name === "SequelizeDatabaseError") {
    return {
      statusCode: 400,
      mensagem: "Erro de banco de dados ao processar a solicitacao.",
    };
  }

  return null;
};

const responderRotaNaoEncontradaGBD = (reqGBD, resGBD, nextGBD) => {
  nextGBD(criarErroGBD(404, "Rota nao encontrada."));
};

const tratarErrosGBD = (erroGBD, reqGBD, resGBD, nextGBD) => {
  const erroSequelizeGBD = mapearErroSequelizeGBD(erroGBD);

  if (erroSequelizeGBD) {
    return resGBD
      .status(erroSequelizeGBD.statusCode)
      .json({ mensagem: erroSequelizeGBD.mensagem });
  }

  if (erroGBD.statusCode) {
    return resGBD
      .status(erroGBD.statusCode)
      .json({ mensagem: erroGBD.message });
  }

  console.error("Erro interno:", erroGBD);
  return resGBD.status(500).json({ mensagem: "Erro interno do servidor." });
};

module.exports = {
  criarErroGBD,
  responderRotaNaoEncontradaGBD,
  tratarErrosGBD,
};
