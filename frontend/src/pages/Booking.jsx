import { useState } from "react";
import axios from "axios";
import "./Booking.css"; // import the CSS file

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    date: "",
    guests: "",
    decoration: "",
  });

  const [message, setMessage] = useState("");

  // handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/bookings", formData);
      setMessage("✅ Booking successful! We’ll contact you soon.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        eventType: "",
        date: "",
        guests: "",
        decoration: "",
      });
    } catch (error) {
      console.error(error);
      setMessage("❌ Booking failed. Please try again.");
    }
  };

  return (
    <div className="booking-container">
      <div className="booking-card">
        <h2>Event Booking</h2>

        {message && (
          <p className={`status-message ${message.includes("✅") ? "success" : "error"}`}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="booking-form">
          <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
          <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />

          <select name="eventType" value={formData.eventType} onChange={handleChange} required>
            <option value="">Select Event Type</option>
            <option value="Wedding">Wedding</option>
            <option value="Birthday">Birthday</option>
            <option value="Corporate">Corporate</option>
            <option value="Concert">Concert</option>
          </select>

          <input type="date" name="date" value={formData.date} onChange={handleChange} required />

          <input type="number" name="guests" placeholder="Number of Guests" value={formData.guests} onChange={handleChange} required />

          <select name="decoration" value={formData.decoration} onChange={handleChange} required>
            <option value="">Choose Decoration</option>
            <option value="Simple">Simple</option>
            <option value="Premium">Premium</option>
            <option value="Luxury">Luxury</option>
          </select>

          <button type="submit">Book Now</button>
        </form>
      </div>
    </div>
  );
}

export default Booking;
