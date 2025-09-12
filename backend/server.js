import express from "express";
import cors from "cors";
import sequelize from "./db.js";
import Vehiculo from "./models/Vehiculo.js";
import vehiculosRouter from "./routes/vehiculos.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API de Vehículos funcionando 🚀");
});

// Rutas
app.use("/vehiculos", vehiculosRouter);

// Sincronizar DB y arrancar servidor
sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
});
