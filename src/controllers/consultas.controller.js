const { ConsultaGBD, AnimalGBD, TutorGBD } = require("../models");
const { criarErroGBD } = require("../middlewares/errorHandler");

const obterIdNumericoGBD = (valorGBD, entidadeGBD) => {
  const idGBD = Number(valorGBD);

  if (!Number.isInteger(idGBD) || idGBD <= 0) {
    throw criarErroGBD(400, `ID de ${entidadeGBD} invalido.`);
  }

  return idGBD;
};

const validarDataHoraGBD = (valorGBD) => {
  if (!valorGBD) {
    throw criarErroGBD(400, "O campo data_consulta e obrigatorio.");
  }

  const dataHoraGBD = new Date(valorGBD);

  if (Number.isNaN(dataHoraGBD.getTime())) {
    throw criarErroGBD(400, "O campo data_consulta esta invalido.");
  }

  return valorGBD;
};

const buscarAnimalObrigatorioGBD = async (animalIdGBD) => {
  const idAnimalGBD = obterIdNumericoGBD(animalIdGBD, "animal");
  const animalGBD = await AnimalGBD.findByPk(idAnimalGBD);

  if (!animalGBD) {
    throw criarErroGBD(404, "Animal informado nao existe.");
  }

  return idAnimalGBD;
};

const validarDadosConsultaGBD = async (corpoGBD) => {
  const animalIdGBD = await buscarAnimalObrigatorioGBD(corpoGBD.animal_id);

  return {
    animal_id: animalIdGBD,
    data_consulta: validarDataHoraGBD(corpoGBD.data_consulta),
    motivo: corpoGBD.motivo ? String(corpoGBD.motivo).trim() : null,
    diagnostico: corpoGBD.diagnostico
      ? String(corpoGBD.diagnostico).trim()
      : null,
    veterinario: corpoGBD.veterinario
      ? String(corpoGBD.veterinario).trim()
      : null,
  };
};

const buscarConsultaCompletaGBD = async (idGBD) =>
  ConsultaGBD.findByPk(idGBD, {
    include: [
      {
        model: AnimalGBD,
        as: "animal",
        attributes: ["id", "nome", "especie", "raca", "data_nascimento"],
        include: [
          {
            model: TutorGBD,
            as: "tutor",
            attributes: ["id", "nome", "telefone", "email"],
          },
        ],
      },
    ],
  });

const listarConsultasGBD = async (reqGBD, resGBD) => {
  const consultasGBD = await ConsultaGBD.findAll({
    include: [
      {
        model: AnimalGBD,
        as: "animal",
        attributes: ["id", "nome", "especie", "raca", "data_nascimento"],
        include: [
          {
            model: TutorGBD,
            as: "tutor",
            attributes: ["id", "nome", "telefone", "email"],
          },
        ],
      },
    ],
    order: [["data_consulta", "DESC"]],
  });

  return resGBD.status(200).json(consultasGBD);
};

const buscarConsultaPorIdGBD = async (reqGBD, resGBD) => {
  const idGBD = obterIdNumericoGBD(reqGBD.params.id, "consulta");
  const consultaGBD = await buscarConsultaCompletaGBD(idGBD);

  if (!consultaGBD) {
    throw criarErroGBD(404, "Consulta nao encontrada.");
  }

  return resGBD.status(200).json(consultaGBD);
};

const criarConsultaGBD = async (reqGBD, resGBD) => {
  const dadosConsultaGBD = await validarDadosConsultaGBD(reqGBD.body);
  const novaConsultaGBD = await ConsultaGBD.create(dadosConsultaGBD);
  const consultaCriadaGBD = await buscarConsultaCompletaGBD(novaConsultaGBD.id);

  return resGBD.status(201).json(consultaCriadaGBD);
};

const atualizarConsultaGBD = async (reqGBD, resGBD) => {
  const idGBD = obterIdNumericoGBD(reqGBD.params.id, "consulta");
  const consultaGBD = await ConsultaGBD.findByPk(idGBD);

  if (!consultaGBD) {
    throw criarErroGBD(404, "Consulta nao encontrada.");
  }

  const dadosConsultaGBD = await validarDadosConsultaGBD(reqGBD.body);
  await consultaGBD.update(dadosConsultaGBD);

  const consultaAtualizadaGBD = await buscarConsultaCompletaGBD(idGBD);
  return resGBD.status(200).json(consultaAtualizadaGBD);
};

const excluirConsultaGBD = async (reqGBD, resGBD) => {
  const idGBD = obterIdNumericoGBD(reqGBD.params.id, "consulta");
  const consultaGBD = await ConsultaGBD.findByPk(idGBD);

  if (!consultaGBD) {
    throw criarErroGBD(404, "Consulta nao encontrada.");
  }

  await consultaGBD.destroy();
  return resGBD.status(204).send();
};

module.exports = {
  listarConsultasGBD,
  buscarConsultaPorIdGBD,
  criarConsultaGBD,
  atualizarConsultaGBD,
  excluirConsultaGBD,
};
