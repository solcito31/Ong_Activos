const express = require("express");
const router = express.Router();

const activoController = require("../controllers/activoController");

console.log("Controller:", activoController); // 👈 DEBUG

router.post("/", activoController.crearActivo);

module.exports = router;