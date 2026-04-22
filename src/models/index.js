const { sequelizeGBD } = require("../../db");
const { definirTutorGBD } = require("./Tutor");
const { definirAnimalGBD } = require("./Animal");
const { definirConsultaGBD } = require("./Consulta");

const TutorGBD = definirTutorGBD(sequelizeGBD);
const AnimalGBD = definirAnimalGBD(sequelizeGBD);
const ConsultaGBD = definirConsultaGBD(sequelizeGBD);

TutorGBD.hasMany(AnimalGBD, {
  foreignKey: "tutor_id",
  as: "animais",
});

AnimalGBD.belongsTo(TutorGBD, {
  foreignKey: "tutor_id",
  as: "tutor",
});

AnimalGBD.hasMany(ConsultaGBD, {
  foreignKey: "animal_id",
  as: "consultas",
});

ConsultaGBD.belongsTo(AnimalGBD, {
  foreignKey: "animal_id",
  as: "animal",
});

module.exports = {
  TutorGBD,
  AnimalGBD,
  ConsultaGBD,
};
