import React from "react";
import { motion } from "motion/react";
import "../assets/css/HistoriasExito.css";

const HistoriasExito = () => {
    const stories = [
        {
            client: "TechFlow Solutions",
            industry: "Tecnología",
            result: "+200%",
            description: "\"Gracias a la automatización de marketing implementada por ScaleLink, hemos visto un aumento increíble en nuestros leads cualificados. Se han convertido en un socio estratégico indispensable para nuestro crecimiento.\"",
        },
        {
            client: "Urban Style",
            industry: "E-commerce",
            result: "3.5x",
            description: "\"El retorno de inversión que logramos en solo 60 días superó todas nuestras expectativas. Su enfoque en datos y creatividad realmente marca la diferencia en el mercado actual.\"",
        },
        {
            client: "Consultora Apex",
            industry: "Servicios B2B",
            result: "#1",
            description: "\"Lograr el primer lugar en Google para nuestras palabras clave principales cambió nuestro negocio. La visibilidad que tenemos ahora nos trae clientes de calidad todos los días.\"",
        },
    ];

    return (
        <section className="historias-section">
            <motion.h2
                className="historias-title"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                Casos de Éxito
            </motion.h2>
            <div className="historias-container">
                {stories.map((story, index) => (
                    <motion.div
                        key={index}
                        className="historia-card"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                    >
                        <span className="client-industry">{story.industry}</span>
                        <h3 className="client-name">{story.client}</h3>
                        <div className="historia-result">{story.result}</div>
                        <p className="historia-desc">{story.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default HistoriasExito;
