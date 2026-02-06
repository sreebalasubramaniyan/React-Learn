 import "./ColorPicker.css";
import React,{ useState } from "react";

function ColorPicker() {
  const [color, setColor] = useState("#ffffff");

  const handleColor = (e) => {
    setColor(e.target.value);
    console.log(document.querySelector(".color-display"))
  };

  return (
    <div className="main">
      <h1>Color Picker</h1>

      <div className="color-display" style={{ backgroundColor: color }}>
        <p>Selected Color</p>
        <p>{color}</p>
      </div>

      <label>Select a Color: </label>
      <input type="color" value={color} onChange={handleColor} />
    </div>
  );
}

export default ColorPicker;
