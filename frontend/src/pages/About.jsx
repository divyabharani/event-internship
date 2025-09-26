import "./About.css"; // ✅ Import the CSS file

function About() {
  return (
    <div className="about-container">
      <h1>About Us</h1>
      <p>
        Welcome to <strong>Event Management System</strong> – your one-stop solution for
        planning and organizing unforgettable events. Whether it’s a wedding,
        birthday, corporate function, or concert, we take care of every detail.
      </p>

      <h2>🎯 Our Mission</h2>
      <p>
        Our mission is to make your special moments stress-free and memorable. We
        combine creativity, passion, and professional expertise to deliver
        extraordinary events tailored to your needs.
      </p>

      <h2>💡 What We Offer</h2>
      <ul>
        <li>Wedding Planning & Decoration</li>
        <li>Birthday Party Arrangements</li>
        <li>Corporate Event Management</li>
        <li>Concert & Entertainment Setup</li>
        <li>Customized Decoration Packages</li>
      </ul>

      <h2>📍 Why Choose Us?</h2>
      <p>
        With years of experience, a dedicated team, and trusted partners, we ensure
        your events are seamless, elegant, and unforgettable. Your happiness is our
        priority!
      </p>
    </div>
  );
}

export default About;
