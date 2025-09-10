import React, { useEffect, useState } from "react";
import axios from "axios";

function ListaVehiculos() {
    const [vehiculos, setVehiculos] = useState([]);
    const [formData, setFormData] = useState({
        marca: "",
        localidad: "",
        aspirante: "",
    });

    // Obtener vehículos al cargar
    useEffect(() => {
        fetchVehiculos();
    }, []);

    const fetchVehiculos = async () => {
        const res = await axios.get("http://localhost:3001/vehiculos");
        setVehiculos(res.data);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post("http://localhost:3001/vehiculos", formData);
        setFormData({ marca: "", localidad: "", aspirante: "" });
        fetchVehiculos();
    };

    const handleDelete = async (id) => {
        await axios.delete(`http://localhost:3001/vehiculos/${id}`);
        fetchVehiculos();
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>🚗 Lista de Vehículos</h1>

            {/* Formulario */}
            <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    name="marca"
                    placeholder="Marca"
                    value={formData.marca}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="localidad"
                    placeholder="Localidad"
                    value={formData.localidad}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="aspirante"
                    placeholder="Aspirante"
                    value={formData.aspirante}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Agregar</button>
            </form>

            {/* Tabla */}
            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Marca</th>
                        <th>Localidad</th>
                        <th>Aspirante</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {vehiculos.map((v) => (
                        <tr key={v.id}>
                            <td>{v.id}</td>
                            <td>{v.marca}</td>
                            <td>{v.localidad}</td>
                            <td>{v.aspirante}</td>
                            <td>
                                <button onClick={() => handleDelete(v.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListaVehiculos;
