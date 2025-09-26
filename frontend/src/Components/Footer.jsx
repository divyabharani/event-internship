function Footer() {
  return (
    <footer style={{ background: "#222", color: "white", padding: "20px", marginTop: "40px" }}>
      <div style={{ textAlign: "center" }}>
        <h3>Event Management System</h3>
        <p>📍 123 Main Street, Chennai, India</p>
        <p>📞 +91 98765 43210 | ✉️ contact@eventmanagement.com</p>

        {/* Social Links */}
        <div style={{ marginTop: "10px" }}>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "white", marginRight: "15px" }}
          >
            Facebook
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "white", marginRight: "15px" }}
          >
            Instagram
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "white" }}
          >
            Twitter
          </a>
        </div>

        <p style={{ marginTop: "15px", fontSize: "14px" }}>
          © {new Date().getFullYear()} Event Management. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
