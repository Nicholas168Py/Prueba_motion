import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <div className="home-container">
            {/* Logo superior izquierdo */}
            <div className="logo-container">
                <img src="/Imagologo_motion.svg" alt="Logo" className="logo" />
            </div>

            {/* Texto principal con imagen intercalada */}
            <div className="content">
                <h1 className="title top-text">BIENVENIDO A</h1>
                <Link to="/vehiculos">
                    <img
                        src="/Telefono-01.png"
                        alt="Ilustración"
                        className="main-image"
                    />
                </Link>
                <h1 className="title bottom-text">MONITORING INNOVATION</h1>
            </div>

            {/* Footer con los links */}
            <footer className="footer">
                <Link to="/">MONITORINGINNOVATION</Link>
                <Link to="/">GPS CONTROL</Link>
                <a href="https://github.com/tu-repo-front" target="_blank" rel="noopener noreferrer">
                    Link repo front
                </a>
                <a href="https://github.com/tu-repo-back" target="_blank" rel="noopener noreferrer">
                    Link repo back
                </a>
            </footer>
        </div>
    );
}

export default Home;
