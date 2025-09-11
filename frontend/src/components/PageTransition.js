import React from "react";
import { motion } from "framer-motion";
import "./PageTransition.css";

function PageTransition({ isActive }) {
    return (
        <motion.div
            className="transition-circle"
            initial={{ scale: 0, x: "100%" }}
            animate={isActive ? { scale: 2, x: 0 } : { scale: 0, x: "100%" }}
            transition={{ duration: 0.8, ease: "anticipate" }}
        />
    );
}

export default PageTransition;
