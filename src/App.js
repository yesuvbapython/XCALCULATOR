import React, { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [isResultShown, setIsResultShown] = useState(false);

  const handleClick = (value) => {
    // 👉 If result was just shown, start fresh
    if (isResultShown) {
      setInput(value);
      setResult("");
      setIsResultShown(false);
    } else {
      setInput((prev) => prev + value);
    }
  };

  const handleClear = () => {
    setInput("");
    setResult("");
    setIsResultShown(false);
  };

  const handleEqual = () => {
    try {
      if (input === "") {
        setResult("Error");
        setIsResultShown(true);
        return;
      }

      if (/[+\-*/]$/.test(input)) {
        setResult("Error");
        setIsResultShown(true);
        return;
      }

      // eslint-disable-next-line no-new-func
      const res = new Function(`return (${input})`)();

      setResult(res);
      setIsResultShown(true);
    } catch {
      setResult("Error");
      setIsResultShown(true);
    }
  };

  return (
    <div>
      <input value={input} readOnly />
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