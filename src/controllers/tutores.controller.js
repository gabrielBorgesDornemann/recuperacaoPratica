const { TutorGBD } = require("../models");
const { criarErroGBD } = require("../middlewares/errorHandler");

const obterIdNumericoGBD = (valorGBD, entidadeGBD) => {
  const idGBD = Number(valorGBD);

  if (!Number.isInteger(idGBD) || idGBD <= 0) {
    throw criarErroGBD(400, `ID de ${entidadeGBD} invalido.`);
  }

  return idGBD;
};

const validarEmailGBD = (emailGBD) => {
  if (emailGBD == null || emailGBD === "") {
    return null;
  }

  if (!String(emailGBD).includes("@")) {
    throw criarErroGBD(400, "Email informado e invalido.");
  }

  return String(emailGBD).trim();
};

const validarDadosTutorGBD = (corpoGBD) => {
  if (!corpoGBD.nome || !String(corpoGBD.nome).trim()) {
    throw criarErroGBD(400, "O campo nome do tutor e obrigatorio.");
  }

  return {
    nome: String(corpoGBD.nome).trim(),
    telefone: corpoGBD.telefone ? String(corpoGBD.telefone).trim() : null,
    email: validarEmailGBD(corpoGBD.email),
  };
};

const listarTutoresGBD = async (reqGBD, resGBD) => {
  const tutoresGBD = await TutorGBD.findAll({
    order: [["id", "ASC"]],
  });

  return resGBD.status(200).json(tutoresGBD);
};

const buscarTutorPorIdGBD = async (reqGBD, resGBD) => {
  const idGBD = obterIdNumericoGBD(reqGBD.params.id, "tutor");
  const tutorGBD = await TutorGBD.findByPk(idGBD);

  if (!tutorGBD) {
    throw criarErroGBD(404, "Tutor nao encontrado.");
  }

  return resGBD.status(200).json(tutorGBD);
};

const criarTutorGBD = async (reqGBD, resGBD) => {
  const dadosTutorGBD = validarDadosTutorGBD(reqGBD.body);
  const novoTutorGBD = await TutorGBD.create(dadosTutorGBD);

  return resGBD.status(201).json(novoTutorGBD);
};

const atualizarTutorGBD = async (reqGBD, resGBD) => {
  const idGBD = obterIdNumericoGBD(reqGBD.params.id, "tutor");
  const dadosTutorGBD = validarDadosTutorGBD(reqGBD.body);
  const tutorGBD = await TutorGBD.findByPk(idGBD);

  if (!tutorGBD) {
    throw criarErroGBD(404, "Tutor nao encontrado.");
  }

  await tutorGBD.update(dadosTutorGBD);
  return resGBD.status(200).json(tutorGBD);
};

const excluirTutorGBD = async (reqGBD, resGBD) => {
  const idGBD = obterIdNumericoGBD(reqGBD.params.id, "tutor");
  const tutorGBD = await TutorGBD.findByPk(idGBD);

  if (!tutorGBD) {
    throw criarErroGBD(404, "Tutor nao encontrado.");
  }

  await tutorGBD.destroy();
  return resGBD.status(204).send();
};

module.exports = {
  listarTutoresGBD,
  buscarTutorPorIdGBD,
  criarTutorGBD,
  atualizarTutorGBD,
  excluirTutorGBD,
};
