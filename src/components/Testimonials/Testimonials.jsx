import { Star } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const reviews = [
    {
      name: "Alex M.",
      company: "AeroTech Solutions",
      review: "Zyra3D delivered our drone prototypes in record time. The precision of their 3D printing and the durability of the carbon fiber parts were exactly what we needed.",
      rating: 5
    },
    {
      name: "Sarah K.",
      company: "Innovate IoT",
      review: "The custom Arduino enclosures they designed for us look incredibly premium. The sleek matte black finish with subtle branding elevated our product's feel.",
      rating: 5
    },
    {
      name: "David R.",
      company: "Robotics Inc.",
      review: "Their mechanical gear assemblies are top-notch. Finding a partner who understands both CAD design and manufacturing tolerances is rare.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="section testimonials-section">
      <h2 className="section-title">Client <span>Reviews</span></h2>
      <p className="section-subtitle">
        Trusted by startups and engineering firms to deliver uncompromising quality.
      </p>

      <div className="testimonials-grid">
        {reviews.map((item, index) => (
          <div key={index} className="testimonial-card glass-panel">
            <div className="stars">
              {[...Array(item.rating)].map((_, i) => (
                <Star key={i} size={18} fill="var(--accent-neon)" color="var(--accent-neon)" />
              ))}
            </div>
            <p className="review-text">"{item.review}"</p>
            <div className="reviewer-info">
              <div className="reviewer-avatar">
                {item.name.charAt(0)}
              </div>
              <div>
                <h4>{item.name}</h4>
                <span>{item.company}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
