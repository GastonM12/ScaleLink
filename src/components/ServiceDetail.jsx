import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { services } from "../data/services";
import { ChevronLeft } from "lucide-react";
import { motion } from "motion/react";
import "../assets/css/ServiceDetail.css";

const ServiceDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const service = services.find((s) => s.id === parseInt(id));

    if (!service) {
        return <div className="service-detail-container">Service not found</div>;
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
            },
        },
        exit: {
            opacity: 0,
            transition: { duration: 0.3 },
        },
    };

    const imageVariants = {
        hidden: {
            opacity: 0,
            y: 300,
            rotateY: -30,
            skewY: 30,
        },
        visible: {
            opacity: 1,
            y: 0,
            rotateY: 0,
            skewY: 0,
            transition: {
                type: "spring",
                stiffness: 50,
                damping: 20,
                duration: 0.9,
            },
        },
        exit: {
            opacity: 0,
            y: 300,
            rotateY: -30,
            skewY: 30,
            transition: { duration: 0.5 },
        },
    };

    const infoVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 50,
                damping: 20,
            },
        },
        exit: {
            opacity: 0,
            y: 50,
            transition: { duration: 0.3 },
        },
    };

    return (
        <motion.div
            className="service-detail-container"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
        >
            <button className="back-btn" onClick={() => navigate("/#servicios")}>
                <ChevronLeft size={30} /> Back
            </button>
            <div className="service-detail-content">
                <motion.div
                    className="service-detail-image-container"
                    variants={imageVariants}
                >
                    <img src={service.image} alt={service.title} />
                </motion.div>
                <motion.div className="service-detail-info" variants={infoVariants}>
                    <h1>{service.title}</h1>
                    <div className="service-features-card">
                        <h3>Qué incluye:</h3>
                        <ul>
                            {service.features &&
                                service.features.map((feature, index) => (
                                    <li key={index}>{feature}</li>
                                ))}
                        </ul>
                    </div>
                    <p>{service.description}</p>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default ServiceDetail;
