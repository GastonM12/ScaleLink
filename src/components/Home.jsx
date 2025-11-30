//css
import "../assets/css/Home.css";
//icons
import Typewriter from "./Typewriter";
import { Linkedin } from "lucide-react";
import { motion } from "motion/react";
import iconsFacebook from "../assets/icons/icons8-facebook-50.png";
import iconsInsta from "../assets/icons/icons8-insta-50.png";


const Home = () => {
   return (
      <main className="home">
         <div className="containerRedes">
            <motion.div
               className="redes"
               initial={{ opacity: 0, x: -50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8, delay: 0.5 }}
            >
               <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><img src={iconsFacebook} alt="Facebook" width={"25px"} /></a>
               <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><img src={iconsInsta} alt="Instagram" width={"25px"} /></a>
               <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><Linkedin size={25} color="white" strokeWidth={1.5} /></a>
            </motion.div>
         </div>
         <section className="containerTitle">
            <motion.span
               className="lineaHome"
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.2 }}
            >
               We are
            </motion.span>
            <motion.h1
               className="titleHome"
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8 }}
            >
               ScaleLink
            </motion.h1>
            <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 1, delay: 0.8 }}
            >
               <Typewriter />
            </motion.div>

         </section>
         <motion.div
            className="containerLinks"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
         >
            <p>
               Projects
               <span></span>
            </p>
         </motion.div>
      </main>
   );
};

export default Home;
