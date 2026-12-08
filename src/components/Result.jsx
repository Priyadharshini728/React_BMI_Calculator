
import { Link, useLocation } from "react-router-dom";

function Result() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const rawBmi = params.get("bmi");
  const bmi = Number(rawBmi);

  if (!rawBmi || !Number.isFinite(bmi) || bmi <= 0) {
    return (
      <div className="page result-page">
        <main className="result-container">
          <span className="section-label">PULSE / RESULTS</span>
          <h1>No result <span>found.</span></h1>
          <p>Please enter your height and weight first.</p>
          <Link to="/bmi" className="primary-btn">
            Open Calculator ↗
          </Link>
        </main>
      </div>
    );
  }

  let category = "";
  let description = "";
  let categoryClass = "";

  if (bmi < 18.5) {
    category = "Underweight";
    description = "Your BMI is below the standard healthy range.";
    categoryClass = "underweight";
  } else if (bmi < 25) {
    category = "Normal";
    description = "Your BMI falls within the standard healthy range.";
    categoryClass = "normal";
  } else if (bmi < 30) {
    category = "Overweight";
    description = "Your BMI is above the standard healthy range.";
    categoryClass = "overweight";
  } else {
    category = "Obese";
    description = "Your BMI is in the obesity range.";
    categoryClass = "obese";
  }

  const indicatorPosition = Math.min(
    Math.max(((bmi - 10) / 30) * 100, 0),
    100
  );

  return (
    <div className="page result-page">
      <main className="result-container">
        <section className="result-heading">
          <span className="section-label">PULSE / YOUR RESULTS</span>
          <h1>
            Here's your <span>health snapshot.</span>
          </h1>
          <p>Your calculation is ready. Take a look at your result.</p>
        </section>

        <section className="result-card">
          <div className="result-top">
            <div>
              <span className="result-label">YOUR BODY MASS INDEX</span>
              <div className="result-value">{bmi.toFixed(1)}</div>
            </div>

            <div className={`category-badge ${categoryClass}`}>
              <span>●</span> {category}
            </div>
          </div>

          <div className="result-divider"></div>

          <div className="result-description">
            <span className="description-icon">✦</span>
            <p>{description}</p>
          </div>
        </section>

        <section className="range-section">
          <div className="range-heading">
            <div>
              <span className="section-label">BMI CLASSIFICATION</span>
              <h2>Understand your range</h2>
            </div>
            <span className="range-unit">BMI VALUE</span>
          </div>

          <div className="range-bar">
            <div className="range-segment underweight-bar"></div>
            <div className="range-segment normal-bar"></div>
            <div className="range-segment overweight-bar"></div>
            <div className="range-segment obese-bar"></div>
          </div>

          <div className="range-indicator">
            <span style={{ left: `${indicatorPosition}%` }}>▲</span>
          </div>

          <div className="range-labels">
            <div>
              <strong>Below 18.5</strong>
              <span>Underweight</span>
            </div>
            <div>
              <strong>18.5 – 24.9</strong>
              <span>Normal</span>
            </div>
            <div>
              <strong>25 – 29.9</strong>
              <span>Overweight</span>
            </div>
            <div>
              <strong>30+</strong>
              <span>Obese</span>
            </div>
          </div>
        </section>

        <div className="result-actions">
          <Link to="/bmi" className="primary-btn">
            Calculate Again ↻
          </Link>
          <Link to="/" className="secondary-btn">
            Back to Home
          </Link>
        </div>

        <p className="result-note">
          BMI is a general screening measure, not a medical diagnosis.
        </p>
      </main>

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

export default Result;
