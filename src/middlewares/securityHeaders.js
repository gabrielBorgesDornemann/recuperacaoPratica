const aplicarCabecalhosSegurancaGBD = (reqGBD, resGBD, nextGBD) => {
  resGBD.setHeader("X-Content-Type-Options", "nosniff");
  resGBD.setHeader("X-Frame-Options", "DENY");
  resGBD.setHeader("Referrer-Policy", "no-referrer");
  resGBD.setHeader("X-DNS-Prefetch-Control", "off");
  resGBD.setHeader(
    "Permissions-Policy",
    "geolocation=(), microphone=(), camera=()",
  );

  nextGBD();
};

module.exports = {
  aplicarCabecalhosSegurancaGBD,
};
