const db = require("../config/db");

// 🔹 GET
const obtenerActivos = (req, res) => {
  const sql = "SELECT * FROM activos";

  db.query(sql, (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        error: "Error al obtener activos"
      });
    }

    res.json(results);
  });
};

// 🔹 POST
const crearActivo = (req, res) => {
  const { nombre, categoria, estado } = req.body || {};

  if (!nombre || !categoria || !estado) {
    return res.status(400).json({
      error: "Faltan datos (nombre, categoria, estado)"
    });
  }

  const sql = `
    INSERT INTO activos (nombre, categoria, estado)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [nombre, categoria, estado], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json({
      mensaje: "Activo creado",
      activo_id: result.insertId
    });
  });
};

// 🔥 EXPORTAR TODO
module.exports = {
  crearActivo,
  obtenerActivos
};