import React, { useState } from "react";

// Celsius Input Component
const CelsiusInput = ({ celsius, setCelsius }) => {
  const handleChange = (e) => setCelsius(e.target.value);
  return (
    <div style={{ margin: "10px" }}>
      <label>Celsius: </label>
      <input type="number" value={celsius} onChange={handleChange} />
    </div>
  );
};

// Fahrenheit Input Component
const FahrenheitInput = ({ fahrenheit, setFahrenheit }) => {
  const handleChange = (e) => setFahrenheit(e.target.value);
  return (
    <div style={{ margin: "10px" }}>
      <label>Fahrenheit: </label>
      <input type="number" value={fahrenheit} onChange={handleChange} />
    </div>
  );
};

// Parent Component
const TemperatureConverter = () => {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  // Update Fahrenheit when Celsius changes
  const updateCelsius = (value) => {
    setCelsius(value);
    if (value === "") {
      setFahrenheit("");
    } else {
      setFahrenheit((parseFloat(value) * 9) / 5 + 32);
    }
  };

  // Update Celsius when Fahrenheit changes
  const updateFahrenheit = (value) => {
    setFahrenheit(value);
    if (value === "") {
      setCelsius("");
    } else {
      setCelsius(((parseFloat(value) - 32) * 5) / 9);
    }
  };

  return (
    <div>
      <h1>Temperature Converter</h1>
      <CelsiusInput celsius={celsius} setCelsius={updateCelsius} />
      <FahrenheitInput fahrenheit={fahrenheit} setFahrenheit={updateFahrenheit} />
    </div>
  );
};

export default TemperatureConverter;
