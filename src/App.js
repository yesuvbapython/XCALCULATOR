import React, { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
    setResult("");
  };

  const handleEqual = () => {
  try {
    if (input === "") {
      setResult("Error");
      return;
    }

    if (/[+\-*/]$/.test(input)) {
      setResult("Error");
      return;
    }

    // eslint-disable-next-line no-new-func
    const res = new Function(`return (${input})`)();

    setResult(res);
  } catch {
    setResult("Error");
  }
};
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "50px"
      }}
    >
      {/* INPUT */}
      <input
        value={input}
        readOnly
        style={{
          width: "260px",
          height: "40px",
          fontSize: "18px",
          marginBottom: "10px",
          textAlign: "right"
        }}
      />

      {/* RESULT (only one div) */}
      <div>{result}</div>

      {/* BUTTONS */}
      <div
        style={{
          background: "#222",
          padding: "20px",
          borderRadius: "10px",
          width: "260px",
          marginTop: "10px"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "10px"
          }}
        >
          {[
            "7","8","9","/",
            "4","5","6","*",
            "1","2","3","-",
            "0","C","=","+"
          ].map((btn) => (
            <button
              key={btn}
              onClick={() => {
                if (btn === "C") handleClear();
                else if (btn === "=") handleEqual();
                else handleClick(btn);
              }}
              style={{
                padding: "15px",
                fontSize: "16px",
                borderRadius: "5px",
                border: "none",
                cursor: "pointer"
              }}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}