import { useState } from 'react'

import './App.css'

function App(){
  const [color, setColor] = useState("#ffffff");

  const handleColorChange = (event) => {
    setColor(event.target.value);
  }
  return (
    <div id="color-picker-container" style={{ backgroundColor: color }}>
      <div className="color-card">
        <h1>Pick a Color 🎨</h1>
        <input 
          type="color" 
          id="color-input"
          value={color}
          onChange={handleColorChange}
        ></input>
      </div>
    </div>
  );
}

export default App
