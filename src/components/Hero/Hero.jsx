import ParticleCanvas from './ParticleCanvas';
import { ArrowRight, ChevronDown } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const scrollToPortfolio = (e) => {
    e.preventDefault();
    document.querySelector('#portfolio').scrollIntoView({ behavior: 'smooth' });
  };
  
  const scrollToContact = (e) => {
    e.preventDefault();
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <ParticleCanvas />
      
      <div className="hero-content">
        <div className="hero-badge neon-border">
          <span className="pulse-dot"></span> Next-Gen Manufacturing
        </div>
        
        <h1 className="hero-title">
          Design <span className="dot">•</span> Print <span className="dot">•</span> <span className="neon-text">Innovate</span>
        </h1>
        
        <p className="hero-description">
          Custom 3D Designing & Printing Solutions for Engineering, Robotics & Innovation. Bring your ideas to life with precision and speed.
        </p>
        
        <div className="hero-buttons">
          <a href="#contact" className="btn btn-primary" onClick={scrollToContact}>
            Get a Quote <ArrowRight size={18} />
          </a>
          <a href="#portfolio" className="btn btn-outline" onClick={scrollToPortfolio}>
            View Portfolio
          </a>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <span className="scroll-text">Scroll to explore</span>
        <ChevronDown className="scroll-icon" size={24} />
      </div>
      
      {/* Background gradients */}
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>
    </section>
  );
};

export default Hero;
