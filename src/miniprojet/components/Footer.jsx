// src/components/Footer.jsx
import "../css/footer.css";
//ce composant affiche les informations du site
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo + Info */}
        <div className="footer-section">
          <h2 className="footer-logo">IMMOfinder</h2>
          <p>etage 6 bureau 32, El Hansali et, Ang Rue Med 5, Rue Salah Eddine, Kenitra 14000</p>
          <p>+212 773 866 128</p>
          <a href="#" target="_blank" rel="noopener noreferrer">
            www.immofinder.ma
          </a>
        </div>

        {/* Quick links */}
        <div className="footer-section">
          <h3>Quick links</h3>
          <ul>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Cookies Policy</a></li>
            <li><a href="#">Politique De Confidentialité</a></li>
            <li><a href="#">Terms and Conditions</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        {/* Newsletter + Social */}
        <div className="footer-section">
          <h3>Inscrivez-vous à notre newsletter</h3>
          <p>Recevez en exclusivité les meilleures offres immobilières.</p>
          <div className="social-icons">
            <a href="#"><i className="fab fa-whatsapp"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Immofinder Created by ♥ WebsiteSolo | All Rights Reserved
      </div>
    </footer>
  );
}
