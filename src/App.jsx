import "./App.css";
import { useState } from "react";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [displayValue, setDisplayValue] = useState("Greeting Message");

  const displayGreeting = () => {
    setDisplayValue(inputValue);
    setInputValue("");
  };

  return (
    <div className="App">
      <div className="greeting-container">{displayValue}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input
          id="greeting-message"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button onClick={displayGreeting}>Update text</button>
      </div>
    </div>
  );
}

export default App;
