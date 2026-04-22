const express = require("express");
const {
  listarTutoresGBD,
  buscarTutorPorIdGBD,
  criarTutorGBD,
  atualizarTutorGBD,
  excluirTutorGBD,
} = require("../controllers/tutores.controller");

const roteadorTutoresGBD = express.Router();

roteadorTutoresGBD.get("/", listarTutoresGBD);
roteadorTutoresGBD.get("/:id", buscarTutorPorIdGBD);
roteadorTutoresGBD.post("/", criarTutorGBD);
roteadorTutoresGBD.put("/:id", atualizarTutorGBD);
roteadorTutoresGBD.delete("/:id", excluirTutorGBD);

module.exports = roteadorTutoresGBD;
