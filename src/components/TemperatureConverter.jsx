import React, { useState } from 'react';

/**
 * TemperatureConverter Component
 * Demonstrates:
 * 1. Functional Components
 * 2. useState Hook for two-way state management
 * 3. Controlled Components (input elements bound to state value & onChange handler)
 * 4. Event Handling (onChange & onClick handlers)
 */
function TemperatureConverter() {
  // Controlled Component State Variables
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  // Formula: Celsius to Fahrenheit -> (C * 9/5) + 32
  const handleCelsiusChange = (e) => {
    const val = e.target.value;
    setCelsius(val);

    if (val === '' || isNaN(val)) {
      setFahrenheit('');
    } else {
      const f = (parseFloat(val) * 9) / 5 + 32;
      setFahrenheit(Number.isInteger(f) ? f.toString() : f.toFixed(2));
    }
  };

  // Formula: Fahrenheit to Celsius -> (F - 32) * 5/9
  const handleFahrenheitChange = (e) => {
    const val = e.target.value;
    setFahrenheit(val);

    if (val === '' || isNaN(val)) {
      setCelsius('');
    } else {
      const c = ((parseFloat(val) - 32) * 5) / 9;
      setCelsius(Number.isInteger(c) ? c.toString() : c.toFixed(2));
    }
  };

  // Clear both controlled inputs
  const handleReset = () => {
    setCelsius('');
    setFahrenheit('');
  };

  // Helper to determine weather icon & status based on Celsius value
  const getTemperatureStatus = () => {
    if (celsius === '' || isNaN(celsius)) return { label: 'Enter Temperature', icon: '🌡️', color: '#64748b' };
    const temp = parseFloat(celsius);
    if (temp <= 0) return { label: 'Freezing Cold', icon: '❄️', color: '#38bdf8' };
    if (temp < 20) return { label: 'Cool / Mild', icon: '🍃', color: '#34d399' };
    if (temp < 35) return { label: 'Warm & Pleasant', icon: '☀️', color: '#f59e0b' };
    return { label: 'Extreme Heat', icon: '🔥', color: '#ef4444' };
  };

  const status = getTemperatureStatus();

  return (
    <div className="converter-card">
      <div className="card-header">
        <h1 className="title">Temperature Converter</h1>
        <p className="subtitle">Bidirectional conversion using Controlled Components & useState</p>
      </div>

      {/* Weather Indicator Gauge */}
      <div className="status-indicator-box" style={{ borderColor: status.color }}>
        <span className="status-icon">{status.icon}</span>
        <span className="status-label" style={{ color: status.color }}>{status.label}</span>
      </div>

      {/* Controlled Component 1: Celsius Input */}
      <div className="input-group">
        <label htmlFor="celsius-input" className="input-label">
          Celsius (°C)
        </label>
        <div className="input-field-wrapper">
          <input
            id="celsius-input"
            type="number"
            step="any"
            placeholder="e.g. 25"
            value={celsius}
            onChange={handleCelsiusChange}
            className="controlled-input"
          />
          <span className="unit-badge">°C</span>
        </div>
      </div>

      {/* Conversion Equals Arrow Indicator */}
      <div className="conversion-arrow">
        <span>⇅</span>
      </div>

      {/* Controlled Component 2: Fahrenheit Input */}
      <div className="input-group">
        <label htmlFor="fahrenheit-input" className="input-label">
          Fahrenheit (°F)
        </label>
        <div className="input-field-wrapper">
          <input
            id="fahrenheit-input"
            type="number"
            step="any"
            placeholder="e.g. 77"
            value={fahrenheit}
            onChange={handleFahrenheitChange}
            className="controlled-input"
          />
          <span className="unit-badge">°F</span>
        </div>
      </div>

      {/* Reset Action Button */}
      <button type="button" className="btn-reset" onClick={handleReset}>
        Reset Converter
      </button>
    </div>
  );
}

export default TemperatureConverter;
