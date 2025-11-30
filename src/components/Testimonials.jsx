import React from "react";
import "../assets/css/Testimonials.css";

const Testimonials = () => {
    const testimonials = [
        {
            name: "Carlos Rodriguez",
            role: "CEO, TechStart",
            content: "ScaleLink transformó completamente nuestra presencia digital. Las ventas aumentaron un 150% en los primeros 3 meses.",
            stars: 5,
        },
        {
            name: "Ana Martinez",
            role: "Marketing Director, ModaVibe",
            content: "El equipo es increíblemente profesional. Entendieron nuestra visión y la ejecutaron a la perfección. Altamente recomendados.",
            stars: 5,
        },
        {
            name: "Juan Perez",
            role: "Fundador, EcoLogistics",
            content: "La automatización que implementaron nos ahorra horas de trabajo manual cada semana. Una inversión que vale cada centavo.",
            stars: 5,
        },
    ];

    return (
        <section className="testimonials-section" id="testimonios">
            <h2 className="testimonials-title">Lo que dicen nuestros clientes</h2>
            <div className="testimonials-container">
                {testimonials.map((item, index) => (
                    <div key={index} className="testimonial-card">
                        <div className="stars">
                            {[...Array(item.stars)].map((_, i) => (
                                <span key={i} className="star">★</span>
                            ))}
                        </div>
                        <p className="testimonial-content">"{item.content}"</p>
                        <div className="testimonial-author">
                            <h4 className="author-name">{item.name}</h4>
                            <p className="author-role">{item.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
