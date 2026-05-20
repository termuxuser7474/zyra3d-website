import './Portfolio.css';
import placeholder1 from '../../assets/futuristic_arduino_enclosure.png';
import placeholder2 from '../../assets/robotic_arm_prototype.png';
import placeholder3 from '../../assets/mechanical_gear_assembly.png';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: "IoT Arduino Enclosure",
      category: "Custom Enclosures",
      image: placeholder1,
    },
    {
      id: 2,
      title: "Robotic Arm Joint",
      category: "Mechanical Components",
      image: placeholder2,
    },
    {
      id: 3,
      title: "Precision Gear Assembly",
      category: "Rapid Prototyping",
      image: placeholder3,
    }
  ];

  return (
    <section id="portfolio" className="section">
      <h2 className="section-title">Featured <span>Work</span></h2>
      <p className="section-subtitle">
        Explore our portfolio of high-precision engineering prototypes and custom manufacturing solutions.
      </p>

      <div className="portfolio-grid">
        {projects.map((project) => (
          <div key={project.id} className="portfolio-item">
            <div className="portfolio-image">
              <img src={project.image} alt={project.title} />
              <div className="portfolio-overlay">
                <div className="portfolio-content">
                  <span className="portfolio-category">{project.category}</span>
                  <h3 className="portfolio-title">{project.title}</h3>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
