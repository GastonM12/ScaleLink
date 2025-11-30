import image from "../assets/image/serviceUno.png";
import imageDos from "../assets/image/serviceDos.png";
import imageTres from "../assets/image/serviceTres.png";

export const services = [
    {
        id: 1,
        image: image,
        title: "Google Maps",
        description:
            "Potenciá la visibilidad de tu negocio en tu zona. Te ayudamos a aparecer en Google Maps con una ficha optimizada que mejora tu posicionamiento local y atrae nuevos clientes todos los días.",
        features: [
            "Optimización de perfil de negocio",
            "Gestión de reseñas y calificaciones",
            "Mejora de posicionamiento local",
            "Análisis de estadísticas de búsqueda",
            "Integración con sitio web",
        ],
    },
    {
        id: 2,
        image: imageTres,

        title: "Automatizaciones inteligentes",
        description:
            "Optimizá tus procesos y mejorá la atención al cliente con soluciones automatizadas. Implementamos chatbots y flujos de trabajo inteligentes para ahorrar tiempo y aumentar la eficiencia.",
        features: [
            "Chatbots de atención al cliente",
            "Respuestas automáticas a consultas",
            "Integración con CRM",
            "Automatización de correos electrónicos",
            "Flujos de trabajo personalizados",
        ],
    },
    {
        id: 3,
        image: imageDos,
        title: "Diseño de paginas web",
        description:
            "Sitios web modernos y responsive que convierten visitantes en clientes. Diseño profesional adaptado a tu marca.",
        features: [
            "Diseño responsive y mobile-first",
            "Optimización SEO básica",
            "Integración con redes sociales",
            "Formularios de contacto personalizados",
            "Velocidad de carga optimizada",
        ],
    },
];
