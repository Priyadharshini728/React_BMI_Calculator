# Ex06 BMI Calculator
## Date: 08-12-2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM

### Navbar.jsx:
```

import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        PULSE<span>.</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/bmi">BMI Calculator</Link>
      </div>

      <Link to="/bmi" className="nav-button">
        Get Started ↗
      </Link>
    </nav>
  );
}

export default Navbar;
```
### Home.jsx:
```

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
```
### BMICalculator.jsx:
```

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
```
### Result.jsx :
```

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
```
### App.jsx:
```

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import BMICalculator from "./components/BMICalculator";
import Result from "./components/Result";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BMICalculator />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```
### App.css:
```

/* NAVIGATION */

.navbar {
  height: 82px;
  padding: 0 8%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #101827;
  border-bottom: 1px solid #ffffff12;
  position: relative;
  z-index: 10;
}

.brand,
.footer-brand {
  font-family: "Space Grotesk", sans-serif;
  font-size: 27px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #ffffff;
}

.brand span,
.footer-brand span {
  color: #ff765e;
}

.nav-links {
  display: flex;
  gap: 38px;
}

.nav-links a {
  color: #aab4c3;
  font-size: 14px;
  transition: 0.3s;
}

.nav-links a:hover {
  color: #70e0c0;
}

.nav-button {
  padding: 12px 20px;
  border: 1px solid #ff765e;
  border-radius: 6px;
  color: #ff947f;
  font-size: 13px;
  font-weight: 700;
  transition: 0.3s;
}

.nav-button:hover {
  background: #ff765e;
  color: #101827;
}

/* GENERAL */

.page {
  min-height: calc(100vh - 82px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 80% 15%, #1c3442 0%, transparent 35%),
    #101827;
}

.section-label {
  display: inline-block;
  color: #70e0c0;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2.5px;
}

h1,
h2,
h3 {
  font-family: "Space Grotesk", sans-serif;
}

/* BUTTONS */

.primary-btn {
  min-height: 52px;
  padding: 0 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  border: none;
  border-radius: 7px;
  background: #ff765e;
  color: #101827;
  font-size: 14px;
  font-weight: 700;
  transition: 0.3s;
  cursor: pointer;
}

.primary-btn:hover {
  background: #ff987f;
  transform: translateY(-3px);
  box-shadow: 0 10px 30px #ff765e30;
}

.secondary-btn {
  min-height: 52px;
  padding: 0 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #c0c9d5;
  font-size: 13px;
  font-weight: 600;
  transition: 0.3s;
}

.secondary-btn:hover {
  color: #70e0c0;
}

/* HOME HERO */

.hero {
  width: 84%;
  max-width: 1200px;
  min-height: 590px;
  margin: auto;
  padding: 80px 0;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 65px;
}

.status-label {
  width: fit-content;
  padding: 10px 14px;
  border: 1px solid #70e0c035;
  border-radius: 30px;
  color: #9debd6;
  background: #70e0c010;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.status-dot {
  width: 7px;
  height: 7px;
  margin-right: 8px;
  display: inline-block;
  border-radius: 50%;
  background: #70e0c0;
  box-shadow: 0 0 10px #70e0c0;
}

.hero-content h1 {
  margin-top: 30px;
  font-size: clamp(45px, 5.3vw, 73px);
  line-height: 1.12;
  letter-spacing: -3px;
  color: #f5f7fa;
}

.hero-content h1 span,
.calculator-heading h1 span,
.result-heading h1 span,
.result-container h1 span {
  color: #ff765e;
}

.hero-description {
  max-width: 490px;
  margin: 24px 0 30px;
  color: #9ba8b9;
  font-size: 15px;
  line-height: 1.9;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.hero-note {
  margin-top: 45px;
  color: #8996a8;
  font-size: 12px;
}

.hero-note span {
  margin-right: 8px;
  color: #70e0c0;
}

/* HOME VISUAL */

.hero-visual {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 390px;
}

.visual-glow {
  position: absolute;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: #ff765e20;
  filter: blur(75px);
}

.pulse-card {
  width: min(390px, 100%);
  padding: 30px;
  position: relative;
  z-index: 1;
  border: 1px solid #ffffff1a;
  border-radius: 20px;
  background: linear-gradient(145deg, #202e41, #172333);
  box-shadow: 0 30px 80px #00000045;
  transform: rotate(2deg);
}

.card-top {
  display: flex;
  justify-content: space-between;
  color: #aab7c8;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.live-indicator {
  color: #70e0c0;
  font-size: 9px;
}

.bmi-preview {
  padding: 35px 0 28px;
}

.preview-label,
.preview-small {
  display: block;
  color: #91a0b3;
  font-size: 10px;
  letter-spacing: 1.5px;
}

.preview-value {
  margin: 8px 0;
  color: #ffffff;
  font-family: "Space Grotesk", sans-serif;
  font-size: 76px;
  font-weight: 700;
  line-height: 1.1;
}

.preview-category {
  color: #70e0c0;
  font-size: 12px;
}

.preview-category span {
  margin-right: 5px;
}

.preview-divider {
  height: 1px;
  background: #ffffff18;
}

.preview-bottom {
  padding: 23px 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.preview-bottom strong {
  margin-top: 8px;
  display: block;
  font-family: "Space Grotesk", sans-serif;
  font-size: 24px;
}

.preview-bottom small {
  color: #91a0b3;
  font-size: 11px;
}

.pulse-wave {
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
}

.pulse-wave span {
  width: 5px;
  border-radius: 5px;
  background: #ff765e;
}

.pulse-wave span:nth-child(odd) {
  height: 10px;
}

.pulse-wave span:nth-child(even) {
  height: 23px;
}

.pulse-wave span:nth-child(3),
.pulse-wave span:nth-child(8),
.pulse-wave span:nth-child(12) {
  height: 30px;
  background: #70e0c0;
}

.floating-tag {
  position: absolute;
  right: -15px;
  bottom: 18px;
  z-index: 2;
  padding: 14px 18px;
  border: 1px solid #ffffff20;
  border-radius: 8px;
  background: #202e41;
  color: #dce4ec;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
  box-shadow: 0 10px 30px #00000030;
}

.floating-tag span {
  margin-right: 6px;
  color: #70e0c0;
}

/* HOW IT WORKS */

.how-section {
  padding: 65px 8% 85px;
  background: #151f30;
  border-top: 1px solid #ffffff10;
}

.section-heading {
  margin-bottom: 35px;
  text-align: center;
}

.section-heading h2 {
  margin: 12px 0;
  font-size: 32px;
}

.section-heading p {
  color: #96a3b4;
  font-size: 13px;
}

.steps-grid {
  max-width: 1150px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.step-card {
  padding: 28px;
  border: 1px solid #ffffff13;
  border-radius: 12px;
  background: #1c293b;
  transition: 0.3s;
}

.step-card:hover {
  border-color: #70e0c080;
  transform: translateY(-5px);
}

.step-number {
  color: #ff765e;
  font-family: "Space Grotesk", sans-serif;
  font-size: 24px;
  font-weight: 700;
}

.step-card h3 {
  margin: 20px 0 10px;
  font-size: 18px;
}

.step-card p {
  color: #9ba8b9;
  font-size: 13px;
  line-height: 1.8;
}

/* CALCULATOR PAGE */

.calculator-layout {
  width: 84%;
  max-width: 1150px;
  flex: 1;
  margin: auto;
  padding: 85px 0;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  align-items: center;
  gap: 85px;
}

.calculator-heading h1 {
  margin-top: 22px;
  font-size: clamp(45px, 5vw, 65px);
  line-height: 1.15;
  letter-spacing: -2px;
}

.calculator-heading > p {
  max-width: 420px;
  margin: 24px 0;
  color: #9ba8b9;
  font-size: 14px;
  line-height: 1.9;
}

.formula-card {
  width: fit-content;
  margin-top: 35px;
  padding: 18px 22px;
  display: flex;
  align-items: center;
  gap: 15px;
  border: 1px solid #70e0c035;
  border-radius: 10px;
  background: #70e0c010;
}

.formula-symbol {
  color: #70e0c0;
  font-family: "Space Grotesk", sans-serif;
  font-size: 30px;
  font-weight: 700;
}

.formula-card strong {
  color: #70e0c0;
  font-size: 10px;
  letter-spacing: 1px;
}

.formula-card p {
  margin-top: 6px;
  color: #d5dce5;
  font-size: 13px;
}

/* CALCULATOR PANEL */

.calculator-panel {
  padding: 38px;
  border: 1px solid #ffffff18;
  border-radius: 18px;
  background: linear-gradient(145deg, #202e41, #172333);
  box-shadow: 0 25px 70px #00000035;
}

.panel-heading {
  margin-bottom: 35px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.panel-heading h2 {
  margin-top: 10px;
  font-size: 25px;
}

.panel-icon {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: #ff765e18;
  color: #ff765e;
  font-size: 22px;
}

.field-group {
  margin-bottom: 25px;
}

.field-group label {
  display: block;
  margin-bottom: 11px;
  color: #c1ccd8;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.field-box {
  height: 65px;
  padding: 0 18px;
  display: flex;
  align-items: center;
  border: 1px solid #ffffff20;
  border-radius: 8px;
  background: #111c2b;
  transition: 0.3s;
}

.field-box:focus-within {
  border-color: #70e0c0;
  box-shadow: 0 0 0 3px #70e0c015;
}

.field-box input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: white;
  font-family: "Space Grotesk", sans-serif;
  font-size: 23px;
  font-weight: 600;
}

.field-box input::placeholder {
  color: #627084;
}

.field-box span {
  color: #70e0c0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

.form-error {
  margin-bottom: 18px;
  color: #ff9788;
  font-size: 12px;
}

.submit-btn {
  width: 100%;
  margin-top: 5px;
}

.privacy-note {
  margin-top: 22px;
  color: #8e9bad;
  font-size: 11px;
  text-align: center;
}

/* RESULT PAGE */

.result-container {
  width: 84%;
  max-width: 950px;
  margin: auto;
  padding: 65px 0 75px;
}

.result-heading {
  margin-bottom: 35px;
  text-align: center;
}

.result-heading h1 {
  margin: 15px 0;
  font-size: clamp(36px, 5vw, 56px);
  letter-spacing: -2px;
}

.result-heading p {
  color: #9ba8b9;
  font-size: 14px;
}

.result-card {
  padding: 35px;
  border: 1px solid #ffffff1a;
  border-radius: 16px;
  background: linear-gradient(135deg, #202e41, #172333);
  box-shadow: 0 20px 60px #00000030;
}

.result-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.result-label {
  color: #aab7c8;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

.result-value {
  margin-top: 10px;
  color: #ffffff;
  font-family: "Space Grotesk", sans-serif;
  font-size: clamp(70px, 10vw, 110px);
  font-weight: 700;
  line-height: 1.1;
}

.category-badge {
  padding: 13px 18px;
  border: 1px solid;
  border-radius: 30px;
  font-size: 13px;
  font-weight: 700;
}

.category-badge span {
  margin-right: 7px;
}

.category-badge.underweight {
  color: #81baff;
  background: #81baff15;
  border-color: #81baff50;
}

.category-badge.normal {
  color: #70e0c0;
  background: #70e0c015;
  border-color: #70e0c050;
}

.category-badge.overweight {
  color: #ffbd75;
  background: #ffbd7515;
  border-color: #ffbd7550;
}

.category-badge.obese {
  color: #ff8b7b;
  background: #ff8b7b15;
  border-color: #ff8b7b50;
}

.result-divider {
  height: 1px;
  margin: 25px 0;
  background: #ffffff18;
}

.result-description {
  display: flex;
  align-items: center;
  gap: 12px;
}

.description-icon {
  color: #70e0c0;
  font-size: 20px;
}

.result-description p {
  color: #b6c1ce;
  font-size: 13px;
  line-height: 1.7;
}

/* BMI RANGE */

.range-section {
  margin: 45px 0 35px;
}

.range-heading {
  margin-bottom: 25px;
  display: flex;
  align-items: end;
  justify-content: space-between;
}

.range-heading h2 {
  margin-top: 10px;
  font-size: 25px;
}

.range-unit {
  color: #8998aa;
  font-size: 10px;
  letter-spacing: 1.5px;
}

.range-bar {
  height: 13px;
  display: flex;
  overflow: hidden;
  border-radius: 20px;
  gap: 3px;
}

.range-segment {
  flex: 1;
}

.underweight-bar {
  background: #81baff;
}

.normal-bar {
  background: #70e0c0;
}

.overweight-bar {
  background: #ffbd75;
}

.obese-bar {
  background: #ff765e;
}

.range-indicator {
  height: 18px;
  position: relative;
}

.range-indicator span {
  position: absolute;
  top: 0;
  transform: translateX(-50%);
  color: #ffffff;
  font-size: 13px;
}

.range-labels {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.range-labels div {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.range-labels strong {
  color: #e5ebf2;
  font-size: 12px;
}

.range-labels span {
  color: #94a2b4;
  font-size: 10px;
}

.result-actions {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 18px;
}

.result-note {
  margin-top: 25px;
  color: #8492a4;
  font-size: 11px;
  text-align: center;
}

/* FOOTER */

.footer {
  margin-top: auto;
  padding: 27px 8%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  border-top: 1px solid #ffffff13;
  background: #0c1421;
}

.footer-brand {
  font-size: 22px;
}

.footer > div:first-child p {
  margin-top: 7px;
  color: #8190a2;
  font-size: 9px;
  letter-spacing: 1.5px;
}

.footer-student {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.footer-student span {
  color: #8190a2;
  font-size: 8px;
  letter-spacing: 1.5px;
}

.footer-student strong {
  color: #e9edf3;
  font-size: 12px;
}

.footer-student small {
  color: #70e0c0;
  font-size: 10px;
}

/* RESPONSIVE DESIGN */

@media (max-width: 850px) {
  .hero {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 45px;
    padding: 65px 0;
  }

  .status-label {
    margin: auto;
  }

  .hero-description {
    margin-left: auto;
    margin-right: auto;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-note {
    margin-top: 30px;
  }

  .hero-visual {
    min-height: 370px;
  }

  .steps-grid {
    grid-template-columns: 1fr;
  }

  .calculator-layout {
    grid-template-columns: 1fr;
    gap: 45px;
  }

  .calculator-heading {
    text-align: center;
  }

  .calculator-heading > p {
    margin-left: auto;
    margin-right: auto;
  }

  .formula-card {
    margin-left: auto;
    margin-right: auto;
    text-align: left;
  }
}

@media (max-width: 600px) {
  .navbar {
    height: 70px;
    padding: 0 5%;
  }

  .brand {
    font-size: 21px;
  }

  .nav-links {
    gap: 13px;
  }

  .nav-links a {
    font-size: 11px;
  }

  .nav-button {
    display: none;
  }

  .hero,
  .calculator-layout,
  .result-container {
    width: 90%;
  }

  .hero-content h1 {
    font-size: 45px;
    letter-spacing: -2px;
  }

  .hero-actions {
    flex-wrap: wrap;
  }

  .pulse-card {
    padding: 23px;
  }

  .floating-tag {
    right: -5px;
    bottom: 0;
    font-size: 8px;
  }

  .how-section {
    padding: 55px 5%;
  }

  .section-heading h2 {
    font-size: 25px;
  }

  .calculator-layout {
    padding: 55px 0;
  }

  .calculator-heading h1 {
    font-size: 43px;
  }

  .calculator-panel {
    padding: 25px 20px;
  }

  .result-container {
    padding: 50px 0;
  }

  .result-card {
    padding: 24px 19px;
  }

  .result-top {
    align-items: flex-start;
    flex-direction: column;
    gap: 18px;
  }

  .range-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }

  .range-labels {
    grid-template-columns: 1fr 1fr;
    row-gap: 18px;
  }

  .result-actions {
    flex-direction: column;
  }

  .footer {
    padding: 25px 5%;
    flex-direction: column;
    text-align: center;
  }

  .footer-student {
    align-items: center;
  }
}
```
### index.css:
```

@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  min-width: 320px;
  min-height: 100vh;
  font-family: "DM Sans", sans-serif;
  background: #101827;
  color: #f5f7fa;
}

button,
input {
  font: inherit;
}

a {
  text-decoration: none;
}

button {
  cursor: pointer;
}
```
### main.jsx :
```

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

## OUTPUT

## OUTPUT

### 1. Home Page

![PULSE Home Page](src/screenshot/s1.jpeg)

### 2. BMI Calculator / Result Page

![PULSE BMI Output](src/screenshot/s2.jpeg)


## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.