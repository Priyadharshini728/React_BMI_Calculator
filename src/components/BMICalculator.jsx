
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BMICalculator() {
  const navigate = useNavigate();

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const heightValue = Number(height);
    const weightValue = Number(weight);

    if (!height || !weight || heightValue <= 0 || weightValue <= 0) {
      setError("Please enter both height and weight.");
      return;
    }

    if (heightValue < 50 || heightValue > 250) {
      setError("Enter a height between 50 and 250 cm.");
      return;
    }

    if (weightValue < 10 || weightValue > 300) {
      setError("Enter a weight between 10 and 300 kg.");
      return;
    }

    const heightInMeters = heightValue / 100;
    const bmi = weightValue / (heightInMeters * heightInMeters);

    setError("");
    navigate(`/result?bmi=${bmi.toFixed(1)}`);
  };

  return (
    <div className="page calculator-page">
      <main className="calculator-layout">
        <section className="calculator-heading">
          <span className="section-label">PULSE / BMI TOOL</span>

          <h1>
            Your numbers.
            <br />
            <span>Your starting point.</span>
          </h1>

          <p>
            A simple calculation can give you a better
            understanding of your body. Enter your details
            to discover your BMI.
          </p>

          <div className="formula-card">
            <span className="formula-symbol">ƒ</span>
            <div>
              <strong>THE BMI FORMULA</strong>
              <p>Weight (kg) ÷ Height (m)²</p>
            </div>
          </div>
        </section>

        <section className="calculator-panel">
          <div className="panel-heading">
            <div>
              <span className="section-label">LET'S GET STARTED</span>
              <h2>Enter your details</h2>
            </div>
            <span className="panel-icon">↗</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field-group">
              <label htmlFor="height">YOUR HEIGHT</label>
              <div className="field-box">
                <input
                  id="height"
                  type="number"
                  min="50"
                  max="250"
                  placeholder="170"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                />
                <span>CM</span>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="weight">YOUR WEIGHT</label>
              <div className="field-box">
                <input
                  id="weight"
                  type="number"
                  min="10"
                  max="300"
                  placeholder="65"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
                <span>KG</span>
              </div>
            </div>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="primary-btn submit-btn">
              Calculate My BMI <span>↗</span>
            </button>
          </form>

          <p className="privacy-note">
            ✦ Your details are used only for this calculation.
          </p>
        </section>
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

export default BMICalculator;
