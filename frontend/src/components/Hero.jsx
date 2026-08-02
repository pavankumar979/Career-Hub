import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Find Your Dream Job</h1>

        <p>
          Discover thousands of job opportunities from top companies and build
          your career with Career Hub.
        </p>

        <div className="hero-buttons">
          <Link to="/jobs">
            <button className="btn-primary">Browse Jobs</button>
          </Link>

          <Link to="/register">
            <button className="btn-secondary">Get Started</button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;