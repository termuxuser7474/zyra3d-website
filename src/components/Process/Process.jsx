import { Lightbulb, PenTool, Printer, PackageCheck } from 'lucide-react';
import './Process.css';

const Process = () => {
  const steps = [
    {
      icon: <Lightbulb size={28} />,
      title: "1. Idea",
      desc: "Share your concept, requirements, and engineering goals."
    },
    {
      icon: <PenTool size={28} />,
      title: "2. CAD Design",
      desc: "Our experts create precise 3D models optimized for manufacturing."
    },
    {
      icon: <Printer size={28} />,
      title: "3. 3D Printing",
      desc: "High-resolution fabrication using industrial-grade materials."
    },
    {
      icon: <PackageCheck size={28} />,
      title: "4. Delivery",
      desc: "Quality check and fast delivery of your functional prototype."
    }
  ];

  return (
    <section id="process" className="section process-section">
      <h2 className="section-title">Our <span>Workflow</span></h2>
      <p className="section-subtitle">
        A streamlined process from concept to physical reality, ensuring speed without compromising precision.
      </p>

      <div className="process-timeline">
        {steps.map((step, index) => (
          <div key={index} className="process-step">
            <div className="step-icon-wrapper neon-border">
              {step.icon}
            </div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-desc">{step.desc}</p>
            {index < steps.length - 1 && <div className="step-connector"></div>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;
