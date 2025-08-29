const mongoose = require("mongoose");

const enseignantSchema = new mongoose.Schema({
  nom: String,
  prenom: String,
  mail: String,
  password: String,
});

module.exports = mongoose.model("enseignants", enseignantSchema);
