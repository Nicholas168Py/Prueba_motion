import express from "express";
import Vehiculo from "../models/Vehiculo.js";

const router = express.Router();

// Obtener todos los vehículos
router.get("/", async (req, res) => {
    const vehiculos = await Vehiculo.findAll();
    res.json(vehiculos);
});

// Obtener un vehículo por ID
router.get("/:id", async (req, res) => {
    const vehiculo = await Vehiculo.findByPk(req.params.id);
    vehiculo ? res.json(vehiculo) : res.status(404).json({ error: "No encontrado" });
});

// Crear vehículo
router.post("/", async (req, res) => {
    try {
        const { marca, localidad, aspirante } = req.body;
        const nuevo = await Vehiculo.create({ marca, localidad, aspirante });
        res.json(nuevo);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Actualizar vehículo
router.put("/:id", async (req, res) => {
    try {
        const { marca, localidad, aspirante } = req.body;
        const vehiculo = await Vehiculo.findByPk(req.params.id);
        if (!vehiculo) return res.status(404).json({ error: "No encontrado" });

        await vehiculo.update({ marca, localidad, aspirante });
        res.json(vehiculo);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Eliminar vehículo
router.delete("/:id", async (req, res) => {
    const vehiculo = await Vehiculo.findByPk(req.params.id);
    if (!vehiculo) return res.status(404).json({ error: "No encontrado" });

    await vehiculo.destroy();
    res.json({ message: "Eliminado correctamente" });
});

export default router;
