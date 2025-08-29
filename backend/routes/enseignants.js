const express = require("express");
const router = express.Router();
const Enseignant = require("../models/enseignant");

router.get("/", async (req, res) => {
  const enseignants = await Enseignant.find();
  res.json(enseignants);
});


module.exports = router;
