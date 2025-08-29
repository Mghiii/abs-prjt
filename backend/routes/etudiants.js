const express = require("express");
const router = express.Router();
const Etudiant = require("../models/etudiant");

router.get("/", async (req, res) => {
  const etudiants = await Etudiant.find();
  res.json(etudiants);
});

module.exports = router;
