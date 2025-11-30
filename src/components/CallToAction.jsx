import React from "react";
import "../assets/css/CallToAction.css";

const CallToAction = () => {
    return (
        <section className="cta-section">
            <div className="cta-content">
                <h2 className="cta-title">¿Listo para escalar tu negocio?</h2>
                <p className="cta-description">
                    Agenda una llamada estratégica gratuita de 15 minutos y descubre cómo podemos ayudarte a conseguir más clientes.
                </p>
                <div className="cta-buttons">
                    <a href="#contacto" className="btn-cta primary">Agendar Llamada</a>
                    <a href="#servicios" className="btn-cta secondary">Ver Servicios</a>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
