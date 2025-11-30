import Logo from "./assets/ScaleLink.png";
import React, { useEffect, useState } from "react";
import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import ServiceDetail from "./components/ServiceDetail";

function App() {
   const location = useLocation();
   const [scrollPosition, setScrollPosition] = useState({ x: 0, y: 0 });

   useEffect(() => {
      const handleScroll = () => {
         const newScrollPosition = {
            x: window.scrollX,
            y: window.scrollY,
         };
         setScrollPosition(newScrollPosition);

      };
      // Añadir el event listener al montar el componente
      window.addEventListener("scroll", handleScroll);
      // Limpiar el event listener al desmontar el componente
      return () => {
         window.removeEventListener("scroll", handleScroll);
      };
   }, []); // El array vacío asegura que este efecto se ejecute solo una vez al montar y desmontar

   return (
      <div className="containerHome">
         <Nav scrollPosition={scrollPosition} />
         <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
               <Route path="/" element={<HomePage scrollPosition={scrollPosition} />} />
               <Route path="/service/:id" element={<ServiceDetail />} />
            </Routes>
         </AnimatePresence>
         <Footer />
      </div>
   );
}

export default App;
