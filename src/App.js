import React, { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [isResultShown, setIsResultShown] = useState(false);

  const isOperator = (ch) => ["+", "-", "*", "/"].includes(ch);

  const handleClick = (value) => {
    // Start fresh if last action was "="
    if (isResultShown) {
      if (isOperator(value)) {
        setInput(result + value);
      } else {
        setInput(value);
        setResult("");
      }
      setIsResultShown(false);
      return;
    }

    // Prevent starting with operator
    if (input === "" && isOperator(value)) return;

    // Prevent consecutive operators
    if (isOperator(value) && isOperator(input.slice(-1))) return;

    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
    setResult("");
    setIsResultShown(false);
  };

  const handleEqual = () => {
    try {
      if (input === "" || isOperator(input.slice(-1))) {
        setResult("Error");
        setIsResultShown(true);
        return;
      }

      // Safe evaluation (no eval)
      // eslint-disable-next-line no-new-func
      const res = new Function(`return (${input})`)();

      setResult(String(res));
      setIsResultShown(true);
    } catch {
      setResult("Error");
      setIsResultShown(true);
    }
  };

  return (
    <div>
      {/* MUST have type="text" */}
      <input type="text" value={input} readOnly />

      {/* ONLY ONE result div */}
      <div>{result}</div>

      <button onClick={() => handleClick("7")}>7</button>
      <button onClick={() => handleClick("8")}>8</button>
      <button onClick={() => handleClick("9")}>9</button>
      <button onClick={() => handleClick("/")}>/</button>

      <button onClick={() => handleClick("4")}>4</button>
      <button onClick={() => handleClick("5")}>5</button>
      <button onClick={() => handleClick("6")}>6</button>
      <button onClick={() => handleClick("*")}>*</button>

      <button onClick={() => handleClick("1")}>1</button>
      <button onClick={() => handleClick("2")}>2</button>
      <button onClick={() => handleClick("3")}>3</button>
      <button onClick={() => handleClick("-")}>-</button>

      <button onClick={() => handleClick("0")}>0</button>
      <button onClick={handleClear}>C</button>
      <button onClick={handleEqual}>=</button>
      <button onClick={() => handleClick("+")}>+</button>
    </div>
  );
}