import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <div className="home-container">
            <div className="logo-container">
                <img src="/logo.png" alt="Logo" className="logo" />
            </div>
            <h1 className="title">BIENVENIDO A</h1>
            <h2 className="subtitle">MONITORING INNOVATION</h2>
            <img src="/landing-image.png" alt="Ilustración" className="main-image" />

            <div className="links">
                <a href="#">MONITORINGINNOVATION</a>
                <a href="#">GPS CONTROL</a>
                <a href="#">Link repo front</a>
                <a href="#">Link repo back</a>
            </div>

            <div className="button-container">
                <Link to="/vehiculos">
                    <button className="btn-ingresar">Ir a Vehículos 🚗</button>
                </Link>
            </div>
        </div>
    );
}

export default Home;
