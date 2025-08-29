const mongoose = require("mongoose");

const etudiantSchema = new mongoose.Schema({
  nom: String,
  prenom: String,
  mail: String,
  password: String,
  niveau: String,
  absence: {
    "8_10": { type: Boolean, default: false },
    "10_12": { type: Boolean, default: false },
    "14_16": { type: Boolean, default: false },
    "16_18": { type: Boolean, default: false },
  },
});

module.exports = mongoose.model("etudiants", etudiantSchema);
