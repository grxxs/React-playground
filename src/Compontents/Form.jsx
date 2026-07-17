import { useState } from "react";

function Form() {
  const [color, setColor] = useState("red");

  const styles = {
    backgroundColor: color,
    height: "300px",
    width: "300px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    borderRadius: "20px",
  };

  const handleChange = (e) => setColor(e.target.value);

  return (
    <div className="loginForm">
      <h3>Color Picker</h3>
      <div style={styles}>
        <p>Wybrany kolor:</p>
        <p>{color}</p>
      </div>
      <p className="">Wybierz kolor:</p>
      <input type="color" onChange={handleChange} value={color} />
    </div>
  );
}

export default Form;
