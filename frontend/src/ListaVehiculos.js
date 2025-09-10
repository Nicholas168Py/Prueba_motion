import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ListaVehiculos.css";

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
        <div className="vehiculos-container">
            {/* Formulario */}
            <form className="vehiculos-form" onSubmit={handleSubmit}>
                <div className="form-header">
                    <img src="/assets/plus.png" alt="Agregar" className="icon-plus" />
                </div>
                {/* Marca */}
                <div className="input-group">
                    <img src="/Icon_vehiculo.svg" alt="Marca" className="input-icon" />
                    <input type="text" placeholder="Mazda" />
                </div>

                {/* Sucursal */}
                <div className="input-group">
                    <img src="/Icon_puntoubicacion.svg" alt="Sucursal" className="input-icon" />
                    <input type="text" placeholder="Chapinero" />
                </div>

                {/* Aspirante */}
                <div className="input-group">
                    <img src="/Icon_persona.svg" alt="Aspirante" className="input-icon" />
                    <input type="text" placeholder="David Sandoval" />
                </div>
                <button type="submit" className="btn-submit">Agregar</button>
            </form>

            {/* Tabla */}
            <table className="vehiculos-table">
                <thead>
                    <tr>
                        <th>Marca</th>
                        <th>Sucursal</th>
                        <th>Aspirante</th>
                    </tr>
                </thead>
                <tbody>
                    {vehiculos.map((v) => (
                        <tr key={v.id}>
                            <td>{v.marca}</td>
                            <td>{v.localidad}</td>
                            <td>
                                {v.aspirante}
                                <span className="acciones">
                                    <img
                                        src="/Icon_editar1.svg"
                                        alt="Editar"
                                        className="icon-action"
                                        onClick={() => console.log("Editar", v.id)}
                                    />
                                    <img
                                        src="/Icon_eliminar1.svg"
                                        alt="Eliminar"
                                        className="icon-action"
                                        onClick={() => handleDelete(v.id)}
                                    />
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListaVehiculos;
