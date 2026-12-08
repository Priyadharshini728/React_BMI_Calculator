
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page home-page">
      <main className="hero">
        <section className="hero-content">
          <div className="status-label">
            <span className="status-dot"></span>
            YOUR PERSONAL HEALTH SPACE
          </div>

          <h1>
            Know your body.
            <br />
            <span>Find your balance.</span>
          </h1>

          <p className="hero-description">
            Your health journey starts with understanding.
            Calculate your Body Mass Index and discover
            where you stand with PULSE.
          </p>

          <div className="hero-actions">
            <Link to="/bmi" className="primary-btn">
              Check My BMI <span>↗</span>
            </Link>

            <a href="#how-it-works" className="secondary-btn">
              Explore More ↓
            </a>
          </div>

          <div className="hero-note">
            <span>✦</span>
            Simple insights. Smarter health awareness.
          </div>
        </section>

        <section className="hero-visual">
          <div className="visual-glow"></div>

          <div className="pulse-card">
            <div className="card-top">
              <span>HEALTH OVERVIEW</span>
              <span className="live-indicator">● LIVE</span>
            </div>

            <div className="bmi-preview">
              <span className="preview-label">BODY MASS INDEX</span>
              <div className="preview-value">22.5</div>
              <span className="preview-category">
                <span>●</span> Normal range
              </span>
            </div>

            <div className="preview-divider"></div>

            <div className="preview-bottom">
              <div>
                <span className="preview-small">HEIGHT</span>
                <strong>170 <small>cm</small></strong>
              </div>

              <div>
                <span className="preview-small">WEIGHT</span>
                <strong>65 <small>kg</small></strong>
              </div>
            </div>

            <div className="pulse-wave">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>

          <div className="floating-tag">
            <span>✦</span> BALANCE BEGINS HERE
          </div>
        </section>
      </main>

      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span className="section-label">THE PROCESS</span>
          <h2>Three steps. One clear picture.</h2>
          <p>Understanding your BMI is simple with PULSE.</p>
        </div>

        <div className="steps-grid">
          <article className="step-card">
            <span className="step-number">01</span>
            <h3>Enter Your Details</h3>
            <p>Add your height and weight to begin your calculation.</p>
          </article>

          <article className="step-card">
            <span className="step-number">02</span>
            <h3>Calculate Your BMI</h3>
            <p>Get your Body Mass Index using a simple formula.</p>
          </article>

          <article className="step-card">
            <span className="step-number">03</span>
            <h3>Explore Your Result</h3>
            <p>View your BMI value and its corresponding category.</p>
          </article>
        </div>
      </section>

      <footer className="footer">
        <div>
          <strong className="footer-brand">PULSE<span>.</span></strong>
          <p>YOUR BODY. YOUR BALANCE. YOUR HEALTH.</p>
        </div>

        <div className="footer-student">
          <span>DESIGNED & DEVELOPED BY</span>
          <strong>Priyadharshini P</strong>
          <small>212224040252</small>
        </div>
      </footer>
    </div>
  );
}

export default Home;
