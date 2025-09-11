import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageTransition from "./components/PageTransition";
import "./Home.css";

function Home() {
    const navigate = useNavigate();
    const [transitionActive, setTransitionActive] = useState(false);

    const handleNavigate = () => {
        setTransitionActive(true);
        setTimeout(() => {
            navigate("/vehiculos");
        }, 800);
    };
    return (
        <div className="home-container">

            {/* animación */}
            <PageTransition isActive={transitionActive} />
            {/* Logo superior izquierdo */}
            <div className="logo-container">
                <img src="/Imagologo_motion.svg" alt="Logo" className="logo" />
            </div>

            {/* Texto principal con imagen intercalada */}
            <div className="content">
                <h1 className="title top-text">BIENVENIDO A</h1>
                <img
                    src="/Telefono-01.png"
                    alt="Ilustración"
                    className="main-image"
                    onClick={handleNavigate}
                />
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
