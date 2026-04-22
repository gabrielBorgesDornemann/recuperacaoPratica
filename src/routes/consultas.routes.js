const express = require("express");
const {
  listarConsultasGBD,
  buscarConsultaPorIdGBD,
  criarConsultaGBD,
  atualizarConsultaGBD,
  excluirConsultaGBD,
} = require("../controllers/consultas.controller");

const roteadorConsultasGBD = express.Router();

roteadorConsultasGBD.get("/", listarConsultasGBD);
roteadorConsultasGBD.get("/:id", buscarConsultaPorIdGBD);
roteadorConsultasGBD.post("/", criarConsultaGBD);
roteadorConsultasGBD.put("/:id", atualizarConsultaGBD);
roteadorConsultasGBD.delete("/:id", excluirConsultaGBD);

module.exports = roteadorConsultasGBD;
