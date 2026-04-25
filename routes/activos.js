const express = require("express");
const router = express.Router();

const {
  crearActivo,
  obtenerActivos   // 👈 IMPORTANTE
} = require("../controllers/activoController");

// POST
router.post("/", crearActivo);

// GET
router.get("/", obtenerActivos);

module.exports = router;