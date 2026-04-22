const { AnimalGBD, TutorGBD, ConsultaGBD } = require("../models");
const { criarErroGBD } = require("../middlewares/errorHandler");

const obterIdNumericoGBD = (valorGBD, entidadeGBD) => {
  const idGBD = Number(valorGBD);

  if (!Number.isInteger(idGBD) || idGBD <= 0) {
    throw criarErroGBD(400, `ID de ${entidadeGBD} invalido.`);
  }

  return idGBD;
};

const validarDataGBD = (valorGBD, nomeCampoGBD) => {
  if (valorGBD == null || valorGBD === "") {
    return null;
  }

  const dataGBD = new Date(valorGBD);

  if (Number.isNaN(dataGBD.getTime())) {
    throw criarErroGBD(400, `O campo ${nomeCampoGBD} esta invalido.`);
  }

  return valorGBD;
};

const buscarTutorObrigatorioGBD = async (tutorIdGBD) => {
  if (tutorIdGBD == null || tutorIdGBD === "") {
    return null;
  }

  const idTutorGBD = obterIdNumericoGBD(tutorIdGBD, "tutor");
  const tutorGBD = await TutorGBD.findByPk(idTutorGBD);

  if (!tutorGBD) {
    throw criarErroGBD(404, "Tutor informado nao existe.");
  }

  return idTutorGBD;
};

const validarDadosAnimalGBD = async (corpoGBD) => {
  if (!corpoGBD.nome || !String(corpoGBD.nome).trim()) {
    throw criarErroGBD(400, "O campo nome do animal e obrigatorio.");
  }

  const tutorIdGBD = await buscarTutorObrigatorioGBD(corpoGBD.tutor_id);

  return {
    nome: String(corpoGBD.nome).trim(),
    especie: corpoGBD.especie ? String(corpoGBD.especie).trim() : null,
    raca: corpoGBD.raca ? String(corpoGBD.raca).trim() : null,
    data_nascimento: validarDataGBD(
      corpoGBD.data_nascimento,
      "data_nascimento",
    ),
    tutor_id: tutorIdGBD,
  };
};

const buscarAnimalComTutorGBD = async (idGBD) =>
  AnimalGBD.findByPk(idGBD, {
    include: [
      {
        model: TutorGBD,
        as: "tutor",
        attributes: ["id", "nome", "telefone", "email"],
      },
    ],
  });

const listarAnimaisGBD = async (reqGBD, resGBD) => {
  const animaisGBD = await AnimalGBD.findAll({
    include: [
      {
        model: TutorGBD,
        as: "tutor",
        attributes: ["id", "nome", "telefone", "email"],
      },
    ],
    order: [["id", "ASC"]],
  });

  return resGBD.status(200).json(animaisGBD);
};

const buscarAnimalPorIdGBD = async (reqGBD, resGBD) => {
  const idGBD = obterIdNumericoGBD(reqGBD.params.id, "animal");
  const animalGBD = await buscarAnimalComTutorGBD(idGBD);

  if (!animalGBD) {
    throw criarErroGBD(404, "Animal nao encontrado.");
  }

  return resGBD.status(200).json(animalGBD);
};

const criarAnimalGBD = async (reqGBD, resGBD) => {
  const dadosAnimalGBD = await validarDadosAnimalGBD(reqGBD.body);
  const novoAnimalGBD = await AnimalGBD.create(dadosAnimalGBD);
  const animalCriadoGBD = await buscarAnimalComTutorGBD(novoAnimalGBD.id);

  return resGBD.status(201).json(animalCriadoGBD);
};

const atualizarAnimalGBD = async (reqGBD, resGBD) => {
  const idGBD = obterIdNumericoGBD(reqGBD.params.id, "animal");
  const animalGBD = await AnimalGBD.findByPk(idGBD);

  if (!animalGBD) {
    throw criarErroGBD(404, "Animal nao encontrado.");
  }

  const dadosAnimalGBD = await validarDadosAnimalGBD(reqGBD.body);
  await animalGBD.update(dadosAnimalGBD);

  const animalAtualizadoGBD = await buscarAnimalComTutorGBD(idGBD);
  return resGBD.status(200).json(animalAtualizadoGBD);
};

const excluirAnimalGBD = async (reqGBD, resGBD) => {
  const idGBD = obterIdNumericoGBD(reqGBD.params.id, "animal");
  const animalGBD = await AnimalGBD.findByPk(idGBD);

  if (!animalGBD) {
    throw criarErroGBD(404, "Animal nao encontrado.");
  }

  await animalGBD.destroy();
  return resGBD.status(204).send();
};

const listarConsultasPorAnimalGBD = async (reqGBD, resGBD) => {
  const idGBD = obterIdNumericoGBD(reqGBD.params.id, "animal");
  const animalGBD = await buscarAnimalComTutorGBD(idGBD);

  if (!animalGBD) {
    throw criarErroGBD(404, "Animal nao encontrado.");
  }

  const consultasGBD = await ConsultaGBD.findAll({
    where: { animal_id: idGBD },
    include: [
      {
        model: AnimalGBD,
        as: "animal",
        attributes: ["id", "nome", "especie", "raca", "data_nascimento"],
      },
    ],
    order: [["data_consulta", "DESC"]],
  });

  return resGBD.status(200).json({
    animal: animalGBD,
    consultas: consultasGBD,
  });
};

module.exports = {
  listarAnimaisGBD,
  buscarAnimalPorIdGBD,
  criarAnimalGBD,
  atualizarAnimalGBD,
  excluirAnimalGBD,
  listarConsultasPorAnimalGBD,
};
