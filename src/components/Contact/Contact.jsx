import { useState } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [result, setResult] = useState("");
  const [status, setStatus] = useState(""); // 'submitting', 'success', 'error'

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus("submitting");
    setResult("Sending...");

    const formData = new FormData(event.target);

    // Replace this with your actual Web3Forms access key
    // You can get one for free at https://web3forms.com/
    formData.append("access_key", "5151112b-5178-4122-93bc-f7131c7fbf0d");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Form Submitted Successfully!");
        setStatus("success");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
        setStatus("error");
      }
    } catch (error) {
      console.log("Error", error);
      setResult("Something went wrong!");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <h2 className="section-title">Get in <span>Touch</span></h2>
      <p className="section-subtitle">
        Ready to bring your ideas to life? Reach out for a quote or custom engineering solution.
      </p>

      <div className="contact-container">
        <div className="contact-info glass-panel">
          <h3>Contact Information</h3>
          <p className="contact-desc">
            We are based in Thanjavur, Tamil Nadu, India, providing manufacturing solutions globally.
          </p>

          <div className="info-item">
            <MapPin className="info-icon" />
            <div>
              <h4>Location</h4>
              <p>Thanjavur, Tamil Nadu, India</p>
            </div>
          </div>

          <div className="info-item">
            <Mail className="info-icon" />
            <div>
              <h4>Email</h4>
              <p>zyrasolutions17@gmail.com</p>
            </div>
          </div>

          <div className="contact-actions">
            <a href="https://wa.me/YOURNUMBER" target="_blank" rel="noopener noreferrer" className="action-btn whatsapp-btn">
              <FaWhatsapp size={20} /> WhatsApp Us
            </a>
            <a href="https://forms.gle/24HkRSqHTGNLMDG36" target="_blank" rel="noopener noreferrer" className="action-btn form-btn neon-border">
              Place an Order
            </a>
            <a href="https://www.instagram.com/zyra3d_solutions?igsh=bXd6aXAxMTJ3NjJv" target="_blank" rel="noopener noreferrer" className="action-btn insta-btn">
              <FaInstagram size={20} /> Instagram
            </a>
          </div>
        </div>

        <div className="contact-form glass-panel">
          <h3>Send a Message</h3>
          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" placeholder="John Doe" className="form-control" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="john@example.com" className="form-control" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Project Details</label>
              <textarea id="message" name="message" rows="5" placeholder="Tell us about your project..." className="form-control" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary submit-btn" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending..." : "Send Request"}
            </button>
            {result && (
              <p style={{ marginTop: '16px', color: status === 'success' ? '#00f3ff' : '#ff4444', textAlign: 'center' }}>
                {result}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
