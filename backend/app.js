const express = require("express");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const cors = require("cors");
const etudiantsRoutes = require("./routes/etudiants");
const enseignantsRoutes = require("./routes/enseignants");
const authRoutes = require("./routes/authRoutes");

dotenv.config();
const app = express();
app.use(bodyParser.json());
app.use(cors())

const PORT = process.env.PORT || 7000;
const MONGO_URL = process.env.MONGO_URL;

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("Database is connected !");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => console.log(error));

app.use("/etudiants", etudiantsRoutes);
app.use("/enseignants", enseignantsRoutes);
app.use("/inscription", authRoutes);
app.use("/login", authRoutes);

app.get("/", (req, res) => {
  res.send("test");
});
