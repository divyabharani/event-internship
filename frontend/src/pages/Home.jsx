import { useState } from "react";
import "./Home.css"; // Import CSS
import heroImage from "../assets/hero-bg.jpg"; // Ensure this image exists in src/assets/

function Home() {
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setContactData({ ...contactData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("✅ Thank you! We’ll get back to you soon.");
    setContactData({ name: "", email: "", message: "" });
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div
        className="hero-section"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="overlay">
          <h1>Welcome to Event Management System</h1>
          <p>
            We provide the best event planning and booking services for weddings,
            birthdays, corporate events, and more. Plan your dream event with us today!
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="contact-section">
        <h2>Contact Us</h2>
        <p>Have questions? Reach out to us using the form below.</p>

        {status && <p className="success-message">{status}</p>}

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={contactData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={contactData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={contactData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Home;
