import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="about-container">
        <div className="about-content">
          <h2 className="section-title" style={{ textAlign: 'left' }}>
            Engineering the <span>Future</span>
          </h2>
          
          <p className="about-text">
            Zyra3D provides cutting-edge custom CAD modeling and 3D printing services tailored for 
            innovation. We specialize in transforming concepts into tangible engineering prototypes, 
            IoT enclosures, robotics parts, and custom mechanical components.
          </p>
          
          <p className="about-text">
            Our functional manufacturing solutions are designed with a focus on precision, durability, 
            and aesthetics—empowering startups, engineers, and creators to accelerate their product 
            development cycle.
          </p>
          
          <div className="stats-grid">
            <div className="stat-card glass-panel neon-border">
              <h3>Custom</h3>
              <p>CAD Modeling</p>
            </div>
            <div className="stat-card glass-panel neon-border">
              <h3>Rapid</h3>
              <p>Prototyping</p>
            </div>
            <div className="stat-card glass-panel neon-border">
              <h3>Functional</h3>
              <p>Manufacturing</p>
            </div>
          </div>
        </div>
        
        <div className="about-visual">
          <div className="visual-circle glass-panel">
            <div className="visual-core neon-border"></div>
            <div className="orbit orbit-1"></div>
            <div className="orbit orbit-2"></div>
            <div className="orbit orbit-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
