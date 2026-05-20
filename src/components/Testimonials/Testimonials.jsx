import { Star } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const reviews = [
    {
      name: "Rahul M.",
      company: "Custom PC Builder",
      review: "Needed a custom mounting bracket for my new PC build because I lost the original one. Zyra3D printed a replacement perfectly and it arrived super fast. Honestly, it feels more solid than the original part!",
      rating: 5
    },
    {
      name: "Kabir",
      company: "College Student",
      review: "Wanted to make a custom controller stand for my desk but didn't have a 3D printer. The print quality was way better than I expected for the price. Super happy with how it turned out!",
      rating: 5
    },
    {
      name: "Sam T.",
      company: "RC Hobbyist",
      review: "I broke a tiny plastic gear on my RC car that you can't buy separately anywhere. They managed to model and print a replacement for me. It fits perfectly and works like a charm. Total lifesavers!",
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
