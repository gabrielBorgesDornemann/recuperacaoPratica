const express = require("express");
const {
  listarAnimaisGBD,
  buscarAnimalPorIdGBD,
  criarAnimalGBD,
  atualizarAnimalGBD,
  excluirAnimalGBD,
  listarConsultasPorAnimalGBD,
} = require("../controllers/animais.controller");

const roteadorAnimaisGBD = express.Router();

roteadorAnimaisGBD.get("/", listarAnimaisGBD);
roteadorAnimaisGBD.get("/:id/consultas", listarConsultasPorAnimalGBD);
roteadorAnimaisGBD.get("/:id", buscarAnimalPorIdGBD);
roteadorAnimaisGBD.post("/", criarAnimalGBD);
roteadorAnimaisGBD.put("/:id", atualizarAnimalGBD);
roteadorAnimaisGBD.delete("/:id", excluirAnimalGBD);

module.exports = roteadorAnimaisGBD;
