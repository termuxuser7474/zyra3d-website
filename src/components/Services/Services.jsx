import { PenTool, Printer, Rocket, Box, Settings, Cpu, Layers } from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <PenTool size={32} />,
      title: "CAD Design",
      description: "Precision 3D modeling and custom CAD designs tailored to your specifications."
    },
    {
      icon: <Printer size={32} />,
      title: "3D Printing",
      description: "High-quality additive manufacturing using advanced materials and techniques."
    },
    {
      icon: <Rocket size={32} />,
      title: "Rapid Prototyping",
      description: "Accelerate your product development with quick-turnaround functional prototypes."
    },
    {
      icon: <Layers size={32} />,
      title: "Product Development",
      description: "End-to-end engineering support from concept to final manufacturing."
    },
    {
      icon: <Settings size={32} />,
      title: "Mechanical Components",
      description: "Custom-engineered gears, joints, and mechanical assemblies."
    },
    {
      icon: <Cpu size={32} />,
      title: "Custom Enclosures",
      description: "Sleek, durable housings for IoT devices, Arduino, and robotics."
    }
  ];

  return (
    <section id="services" className="section">
      <h2 className="section-title">Our <span>Services</span></h2>
      <p className="section-subtitle">
        Comprehensive engineering and manufacturing solutions designed for the innovators of tomorrow.
      </p>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card glass-panel">
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
