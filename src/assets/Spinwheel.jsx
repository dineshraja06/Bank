import React, { useState } from "react";
import "./SpinWheel.css";

function SpinWheel() {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState("");

  const prizes = ["₹10", "₹50", "₹100", "₹0", "₹500", "₹1000"];

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult("");

    // random spin
    const randomDegree = 360 * 8 + Math.floor(Math.random() * 360);
    setRotation(randomDegree);

    setTimeout(() => {
      const selectedIndex = Math.floor(((randomDegree % 360) / 60));
      const selectedPrize = prizes[(6 - selectedIndex) % 6];
      setResult(selectedPrize);
      setSpinning(false);
    }, 5000);
  };

  return (
    <div className="spin-container">
      <div className="arrow"></div>

      <div
        className="wheel"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: "transform 5s ease-out",
        }}
      >
        {prizes.map((p, i) => (
          <div key={i} className="slice" style={{ "--i": i }}>
            <span>{p}</span>
          </div>
        ))}
      </div>

      <button onClick={spin} disabled={spinning}>
        {spinning ? "Spinning..." : "Spin"}
      </button>

      {result && (
        <h2 className="result">
          🎉 You won <span>{result}</span>!
        </h2>
      )}
    </div>
  );
}

export default SpinWheel;
