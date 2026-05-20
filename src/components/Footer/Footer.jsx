import { Hexagon } from 'lucide-react';
import { FaTwitter, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <Hexagon className="logo-icon" />
            <span>Zyra<span>3D</span></span>
          </a>
          <p className="footer-desc">
            Redefining manufacturing with precision 3D printing and advanced engineering solutions.
          </p>
        </div>
        
        <div className="footer-links">
          <div className="link-group">
            <h3>Company</h3>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
          </div>
          <div className="link-group">
            <h3>Legal</h3>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
          <div className="link-group">
            <h3>Social</h3>
            <div className="social-icons">
              <a href="#" aria-label="Twitter"><FaTwitter size={20} /></a>
              <a href="https://www.instagram.com/zyra3d_solutions?igsh=bXd6aXAxMTJ3NjJv" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><FaInstagram size={20} /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedin size={20} /></a>
              <a href="#" aria-label="GitHub"><FaGithub size={20} /></a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Zyra3D. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
