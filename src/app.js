const express = require("express");
const roteadorTutoresGBD = require("./routes/tutores.routes");
const roteadorAnimaisGBD = require("./routes/animais.routes");
const roteadorConsultasGBD = require("./routes/consultas.routes");
const {
  aplicarCabecalhosSegurancaGBD,
} = require("./middlewares/securityHeaders");
const {
  responderRotaNaoEncontradaGBD,
  tratarErrosGBD,
} = require("./middlewares/errorHandler");

const responderStatusApiGBD = (reqGBD, resGBD) => {
  resGBD.status(200).json({
    mensagem: "API da clinica veterinaria em funcionamento.",
  });
};

const criarAplicacaoGBD = () => {
  const appGBD = express();

  appGBD.disable("x-powered-by");
  appGBD.use(aplicarCabecalhosSegurancaGBD);
  appGBD.use(express.json({ limit: "10kb" }));
  appGBD.get("/", responderStatusApiGBD);

  appGBD.use("/tutores", roteadorTutoresGBD);
  appGBD.use("/animais", roteadorAnimaisGBD);
  appGBD.use("/consultas", roteadorConsultasGBD);

  appGBD.use(responderRotaNaoEncontradaGBD);
  appGBD.use(tratarErrosGBD);

  return appGBD;
};

module.exports = {
  criarAplicacaoGBD,
};
