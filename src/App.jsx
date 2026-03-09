import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'

/*function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>Hello Janrelle 👋 Welcome to React</h1>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}*/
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
