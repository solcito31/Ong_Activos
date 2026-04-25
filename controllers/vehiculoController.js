const db = require("../config/db");

// 🔹 1. Obtener todos los vehículos (con nombre del activo 🔥)
const obtenerVehiculos = (req, res) => {
  const sql = `
    SELECT 
      v.*, 
      a.nombre AS nombre_activo,
      a.codigo_inventario
    FROM vehiculos v
    LEFT JOIN activos a ON v.activo_id = a.id
  `;

  db.query(sql, (err, result) => {
    if (err) {
       console.log("ERROR MYSQL:", err); // 🔥 ESTO
       return res.status(500).json(err);
}
    res.json(result);
  });


};

// 🔹 2. Crear vehículo
const crearVehiculo = (req, res) => {
  const {
    activo_id,
    marca,
    modelo,
    anio,
    placa,
    numero_serie,
    tipo_vehiculo,
    kilometraje,
    fecha_compra,
    costo,
    estado,
    sede_id,
    area_id,
    responsable_id,
    imagen
  } = req.body;

  const sql = `
    INSERT INTO vehiculos (
      activo_id, marca, modelo, anio, placa,
      numero_serie, tipo_vehiculo, kilometraje,
      fecha_compra, costo, estado,
      sede_id, area_id, responsable_id, imagen
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      activo_id,
      marca,
      modelo,
      anio,
      placa,
      numero_serie,
      tipo_vehiculo,
      kilometraje,
      fecha_compra,
      costo,
      estado,
      sede_id,
      area_id,
      responsable_id,
      imagen
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        mensaje: "Vehículo creado correctamente 🚀",
        id: result.insertId
      });
    }
  );
};

// 🔹 3. Obtener por ID
const obtenerVehiculoPorId = (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT v.*, a.nombre AS nombre_activo
    FROM vehiculos v
    LEFT JOIN activos a ON v.activo_id = a.id
    WHERE v.id = ?
  `;

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ mensaje: "No encontrado" });
    }

    res.json(result[0]);
  });
};

// 🔹 4. Actualizar vehículo
const actualizarVehiculo = (req, res) => {
  const { id } = req.params;

  const {
    marca,
    modelo,
    año,
    placa,
    numero_serie,
    tipo_vehiculo,
    kilometraje,
    fecha_compra,
    costo,
    estado,
    sede_id,
    area_id,
    responsable_id,
    imagen
  } = req.body;

  const sql = `
    UPDATE vehiculos SET
      marca = ?, modelo = ?, anio = ?, placa = ?,
      numero_serie = ?, tipo_vehiculo = ?, kilometraje = ?,
      fecha_compra = ?, costo = ?, estado = ?,
      sede_id = ?, area_id = ?, responsable_id = ?, imagen = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      marca,
      modelo,
      año,
      placa,
      numero_serie,
      tipo_vehiculo,
      kilometraje,
      fecha_compra,
      costo,
      estado,
      sede_id,
      area_id,
      responsable_id,
      imagen,
      id
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({ mensaje: "Vehículo actualizado ✅" });
    }
  );
};

// 🔹 5. Eliminar vehículo
const eliminarVehiculo = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM vehiculos WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ mensaje: "Vehículo eliminado 🗑️" });
  });
};

module.exports = {
  obtenerVehiculos,
  crearVehiculo,
  obtenerVehiculoPorId,
  actualizarVehiculo,
  eliminarVehiculo
};