const express = require("express");
const cors = require("cors");

const app = express();

// 🔥 IMPORTANTE (ESTO SOLUCIONA TU ERROR)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

// rutas
const vehiculosRoutes = require("./routes/vehiculos");
const activosRoutes = require("./routes/activos");

app.use("/api/vehiculos", vehiculosRoutes);
app.use("/api/activos", activosRoutes);

// servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});