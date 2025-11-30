import "../assets/css/Footer.css";

const Footer = () => {
   return (
      <footer className="footer">
         <div className="footer-container">
            <div className="footer-column">
               <img src=" " alt="ScaleLink Logo" className="logo-footer" />
               <p className="footer-description">
                  Impulsando tu negocio con soluciones digitales innovadoras.
               </p>
            </div>

            <div className="footer-column">
               <h4 className="footer-title">Enlaces Rápidos</h4>
               <ul className="footer-links">
                  <li><a href="#home">Inicio</a></li>
                  <li><a href="#servicios">Servicios</a></li>
                  <li><a href="#casos-exito">Casos de Éxito</a></li>
                  <li><a href="#contacto">Contacto</a></li>
               </ul>
            </div>

            <div className="footer-column">
               <h4 className="footer-title">Contacto</h4>
               <ul className="footer-contact">
                  <li><span className="contact-icon">📧</span> info@scalelink.com</li>
                  <li><span className="contact-icon">📞</span> +123 456 7890</li>
                  <li><span className="contact-icon">📍</span> Ciudad, País</li>
               </ul>
            </div>
         </div>

         <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} ScaleLink. Todos los derechos reservados.</p>
         </div>
      </footer>
   );
};

export default Footer;
