import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Vehiculo = sequelize.define("Vehiculo", {
    marca: {
        type: DataTypes.STRING,
        allowNull: false
    },
    localidad: {
        type: DataTypes.STRING,
        allowNull: false
    },
    aspirante: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

export default Vehiculo;
