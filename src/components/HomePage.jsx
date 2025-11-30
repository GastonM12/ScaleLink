import React, { useEffect } from "react";
import Home from "./Home";
import Servicios from "./Servicios";
import Contacto from "./Contacto";
import CasosExito from "./CasosExito";
import HistoriasExito from "./HistoriasExito";
import { motion } from "motion/react";
import { useLocation } from "react-router-dom";

const HomePage = ({ scrollPosition }) => {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const element = document.querySelector(location.hash);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }
    }, [location.hash]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Home />
            <Servicios scrollPosition={scrollPosition} />
            <CasosExito />
            <HistoriasExito />
            <Contacto />
        </motion.div>
    );
};

export default HomePage;
