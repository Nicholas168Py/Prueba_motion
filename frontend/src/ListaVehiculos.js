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

    const [editingId, setEditingId] = useState(null);  //Para editar los datos

    const [modoCrear, setModoCrear] = useState(false); // Para crear un nuevo dato

    const fetchVehiculos = async () => {
        try {
            const res = await axios.get("http://localhost:3001/vehiculos");
            setVehiculos(res.data);
        } catch (error) {
            console.error("Error al obtener vehículos", error);
        }
    };

    useEffect(() => {
        fetchVehiculos();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await axios.put(`http://localhost:3001/vehiculos/${editingId}`, formData);
                setEditingId(null);
            } else {
                await axios.post("http://localhost:3001/vehiculos", formData);
            }
            setFormData({ marca: "", localidad: "", aspirante: "" });
            setModoCrear(false);
            fetchVehiculos();
        } catch (error) {
            console.error("Error al guardar vehículo", error);
        }
    };

    const handleCancel = () => {
        setFormData({ marca: "", localidad: "", aspirante: "" });
        setModoCrear(false); // 🔹 cancelar vuelve al estado inicial
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:3001/vehiculos/${id}`);
            fetchVehiculos();
        } catch (error) {
            console.error("Error al eliminar vehículo", error);
        }
    };

    const handleEdit = (vehiculo) => {
        // Llenamos el formulario con los datos
        setFormData({
            marca: vehiculo.marca,
            localidad: vehiculo.localidad,
            aspirante: vehiculo.aspirante,
        });
        setEditingId(vehiculo.id);
        setModoCrear(true); // activar formulario también en edición
    };


    return (
        <div className="container">
            <div className="vehiculos-container">
                {/* Formulario */}
                <form className="vehiculos-form" onSubmit={handleSubmit}>
                    {/* Marca */}
                    <div className="input-group">
                        <img
                            src="/Icon_crear.svg"
                            alt="Agregar"
                            className="icon-plus"
                            onClick={() => {
                                setModoCrear(true);
                                setEditingId(null); // 🔹 resetear edición
                                setFormData({ marca: "", localidad: "", aspirante: "" }); // limpiar inputs
                            }}
                        />
                        <div className="first-input">
                            <img src={modoCrear ? "/Icon_vehiculo1.svg" : "/Icon_vehiculo.svg"} alt="Marca" className="input-icon" />
                            <input
                                type="text"
                                name="marca"
                                value={formData.marca}
                                onChange={handleChange}
                                placeholder="Marca"
                                disabled={!modoCrear}
                            />
                        </div>
                    </div>

                    {/* Sucursal */}
                    <div className="input-group">
                        <img src={modoCrear ? "/Icon_puntoubicacion1.svg" : "/Icon_puntoubicacion.svg"} alt="Sucursal" className="input-icon" />
                        <input
                            type="text"
                            name="localidad"
                            value={formData.localidad}
                            onChange={handleChange}
                            placeholder="Localidad"
                            disabled={!modoCrear}
                        />
                    </div>

                    {/* Aspirante */}
                    <div className="input-group">
                        <img src={modoCrear ? "/Icon_persona1.svg" : "/Icon_persona.svg"} alt="Aspirante" className="input-icon" />
                        <input
                            type="text"
                            name="aspirante"
                            value={formData.aspirante}
                            onChange={handleChange}
                            placeholder="Aspirante"
                            disabled={!modoCrear}
                        />
                    </div>
                    {/* Botones */}
                    {modoCrear && (
                        <div className="botones-acciones">
                            {editingId ? (
                                // 🔹 Caso edición → mostrar íconos
                                <>
                                    <img
                                        src="/Icon_confirmar.svg"
                                        alt="Guardar"
                                        className="icon-action"
                                        onClick={handleSubmit}
                                        style={{ cursor: "pointer" }}
                                    />
                                    <img
                                        src="/Icon_cancelar.svg"
                                        alt="Cancelar"
                                        className="icon-action"
                                        onClick={handleCancel}
                                        style={{ cursor: "pointer" }}
                                    />
                                </>
                            ) : (
                                // 🔹 Caso creación → mostrar botones
                                <>
                                    <button type="button" className="btn-cancelar" onClick={handleCancel}>
                                        Cancelar
                                    </button>
                                    <button type="submit" className="btn-submit">
                                        Crear
                                    </button>
                                </>
                            )}
                        </div>
                    )}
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
                                            onClick={() => handleEdit(v)}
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

            <footer className="footer">
                <img src="Imagologotipo_motion.svg" alt="Logo" />
            </footer>
        </div>
    );
}

export default ListaVehiculos;
