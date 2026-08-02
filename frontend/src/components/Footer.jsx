import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <h2>Career Hub</h2>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/jobs">Jobs</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>

      <p>Email: careerhub@gmail.com</p>
      <p>Phone: +91 9876543210</p>

      <p>© 2026 Career Hub. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;