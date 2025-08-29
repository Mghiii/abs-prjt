const express = require("express");
const router = express.Router();
const Etudiant = require("../models/etudiant");
const Enseignant = require("../models/enseignant");
const bcrypt = require("bcrypt");

//register-enseignant
router.post("/enseignant", async (req, res) => {
  try {
    const { nom, prenom, mail, password } = req.body;
    const findEns = await Enseignant.findOne({ mail });
    if (findEns) {
      res.status(400).send("Enseignant est deja existe");
    } else {
      const hashPwd = await bcrypt.hash(password, 10);
      await Enseignant.create({ nom, prenom, mail, password: hashPwd });
      res.status(201).send("l'Enseignant est bien enregistrer !!");
    }
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

module.exports = router;

//register-etudiant
router.post("/etudiant", async (req, res) => {
  try {
    const { nom, prenom, mail, password, niveau } = req.body;
    const findEtd = await Etudiant.findOne({ mail });
    if (findEtd) {
      res.status(400).send("Etudiant deja existe !!");
    } else {
      const hashPwd = await bcrypt.hash(password, 10);
      await Etudiant.create({ nom, prenom, mail, password: hashPwd, niveau });
      res.status(200).send("l'Etudiant est bien enregistrer !!");
    }
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

//login

router.post("/", async (req, res) => {
  try {
    const { mail, password } = req.body;

    const findEns = await Enseignant.findOne({ mail });
    if (findEns) {
      const pwdMatch = await bcrypt.compare(password, findEns.password);
      if (!pwdMatch) {
        return res.status(400).send("Email ou Mot de passe est incorrect !!");
      } else {
        return res.status(200).send(`Bienvenue cher enseignant`);
      }
    }

    const findEtd = await Etudiant.findOne({ mail });
    if (findEtd) {
      const pwdMatch = await bcrypt.compare(password, findEtd.password);
      if (!pwdMatch) {
        return res.status(400).send("Email ou Mot de passe est incorrect !!");
      } else {
        return res.status(200).send(`Bienvenue cher étudiant`);
      }
    }

    return res.status(400).send("Email ou Mot de passe est incorrect !!");
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});
