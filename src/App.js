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

      // Reject invalid ending operator
      if (/[+\-*/]$/.test(input)) {
        setResult("Error");
        return;
      }

      const tokens = input.match(/(\d+|\+|\-|\*|\/)/g);

      if (!tokens) {
        setResult("Error");
        return;
      }

      // Validate sequence (no ++, --, etc.)
      for (let i = 0; i < tokens.length; i++) {
        if (
          ["+", "-", "*", "/"].includes(tokens[i]) &&
          ["+", "-", "*", "/"].includes(tokens[i + 1])
        ) {
          setResult("Error");
          return;
        }
      }

      // Step 1: handle * and /
      let stack = [];
      let i = 0;

      while (i < tokens.length) {
        let token = tokens[i];

        if (token === "*" || token === "/") {
          let prev = stack.pop();
          let next = tokens[++i];

          let val =
            token === "*"
              ? Number(prev) * Number(next)
              : Number(prev) / Number(next);

          stack.push(val);
        } else {
          stack.push(token);
        }
        i++;
      }

      // Step 2: handle + and -
      let resultValue = Number(stack[0]);

      for (let i = 1; i < stack.length; i += 2) {
        let op = stack[i];
        let num = Number(stack[i + 1]);

        if (op === "+") resultValue += num;
        else resultValue -= num;
      }

      setResult(resultValue);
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