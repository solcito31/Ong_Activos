const express = require("express");
const router = express.Router();

const {
  obtenerVehiculos,
  crearVehiculo,
  actualizarVehiculo
} = require("../controllers/vehiculoController");

// GET
router.get("/", obtenerVehiculos);

// POST
router.post("/", crearVehiculo);

// PUT
router.put("/:id", actualizarVehiculo);

module.exports = router;