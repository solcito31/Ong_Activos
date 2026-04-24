const db = require("../config/db");

const crearActivo = (req, res) => {
  const { nombre, categoria, estado } = req.body || {};

  if (!nombre || !categoria || !estado) {
    return res.status(400).json({
      error: "harly No tienes que resolver todo hoy. Paso a paso también es avanzar. Cuida tu mente como cuidas tu cuerpo: con descanso, paciencia y un poco de calma. "
    });
  }

  const sql = `
    INSERT INTO activos (nombre, categoria, estado)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [nombre, categoria, estado], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      mensaje: "Activo creado",
      activo_id: result.insertId
    });
  });
};

module.exports = { crearActivo };