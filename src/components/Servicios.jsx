import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { services } from "../data/services";

import "../assets/css/Servicios.css";

const Servicios = ({ scrollPosition }) => {
   const [activeIndex, setActiveIndex] = useState(1); // Card del medio activa
   const navigate = useNavigate();

   const handlePrev = () => {
      setActiveIndex((prev) => (prev === 0 ? services.length - 1 : prev - 1));
   };

   const handleNext = () => {
      setActiveIndex((prev) => (prev === services.length - 1 ? 0 : prev + 1));
   };

   const handleCardClick = (index) => {
      setActiveIndex(index);
   };

   return (
      <section className="service" id="servicios">
         <div className="content-servicio">
            <h2
               className={
                  scrollPosition.y >= 200
                     ? "service-title"
                     : "service-title-none"
               }
            >
               Servicios
            </h2>
         </div>

         <div className="carousel-controls">
            <button className="carousel-btn" onClick={handlePrev}>
               <ChevronLeft size={30} />
            </button>

            <div
               className={
                  scrollPosition.y >= 250
                     ? "content-service-cards"
                     : "content-service-cards-none"
               }
            >
               {services.map((service, index) => {
                  const isActive = index === activeIndex;

                  return (
                     <div
                        key={service.id}
                        className={`card-service ${isActive ? "active" : "inactive"
                           }`}
                        onClick={() => handleCardClick(index)}
                     >
                        <div className="service-content-img">
                           <img
                              className="sercive-img"
                              src={service.image}
                              alt={service.title}
                           />
                        </div>
                        {isActive && (
                           <>
                              <h3>{service.title}</h3>
                              <p>{service.description}</p>
                              <button
                                 className="btn-service"
                                 onClick={(e) => {
                                    e.stopPropagation();
                                    navigate(`/service/${service.id}`);
                                 }}
                              >
                                 View Service
                              </button>
                           </>
                        )}
                     </div>
                  );
               })}
            </div>

            <button className="carousel-btn" onClick={handleNext}>
               <ChevronRight size={30} />
            </button>
         </div>

         {/* Indicadores */}
         <div className="carousel-indicators">
            {services.map((_, index) => (
               <button
                  key={index}
                  className={`indicator ${index === activeIndex ? "active-indicator" : ""
                     }`}
                  onClick={() => setActiveIndex(index)}
               />
            ))}
         </div>
      </section>
   );
};

export default Servicios;
