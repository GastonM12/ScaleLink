import React, { useState } from "react";
import "../assets/css/FAQ.css";

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const faqs = [
        {
            question: "¿Cuánto tiempo toma ver resultados?",
            answer: "Depende del servicio. Las campañas de publicidad generan tráfico inmediato, mientras que el SEO es una estrategia a mediano plazo (3-6 meses). Sin embargo, nuestras automatizaciones empiezan a ahorrarte tiempo desde el día 1.",
        },
        {
            question: "¿Ofrecen servicios personalizados?",
            answer: "Absolutamente. Entendemos que cada negocio es único. Analizamos tus necesidades específicas y diseñamos una estrategia a medida para maximizar tu retorno de inversión.",
        },
        {
            question: "¿Cómo es el proceso de trabajo?",
            answer: "Comenzamos con una auditoría gratuita, seguida de una propuesta estratégica. Una vez aprobada, iniciamos la implementación con reportes semanales de progreso y métricas claras.",
        },
        {
            question: "¿Tengo permanencia obligatoria?",
            answer: "No creemos en atar a los clientes. Trabajamos mes a mes y nos esforzamos por darte resultados para que elijas quedarte con nosotros porque tu negocio crece.",
        },
    ];

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="faq-section" id="faq">
            <h2 className="faq-title">Preguntas Frecuentes</h2>
            <div className="faq-container">
                {faqs.map((faq, index) => (
                    <div
                        key={index}
                        className={`faq-item ${activeIndex === index ? "active" : ""}`}
                        onClick={() => toggleFAQ(index)}
                    >
                        <div className="faq-question">
                            <h3>{faq.question}</h3>
                            <span className="faq-icon">{activeIndex === index ? "-" : "+"}</span>
                        </div>
                        <div className="faq-answer">
                            <p>{faq.answer}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FAQ;
