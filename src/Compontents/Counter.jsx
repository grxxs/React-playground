import { useState } from "react";

function Counter() {
  const INITIAL_CAR_STATE = {
    year: new Date().getFullYear(),
    make: "Manufacture",
    model: "Model",
  };

  const [counter, setCounter] = useState(0);

  const zmniejsz = () => setCounter((c) => c - 1);
  const zresetuj = () => setCounter(0);
  const zwieksz = () => setCounter((c) => c + 1);

  const [car, setCar] = useState(INITIAL_CAR_STATE);

  const [carList, setCarList] = useState([]);

  function handleChangeCar(e) {
    setCar((c) => ({ ...c, [e.target.name]: e.target.value }));
  }

  function handleAddCar() {
    const carToAdd = car;
    setCarList((c) => [...c, carToAdd]);
    setCar(INITIAL_CAR_STATE);
  }

  function handleRemoveCar(index) {
    setCarList((c) => c.filter((_, i) => i !== index));
  }

  return (
    <div className="counterCar">
      <div>
        <p>{counter}</p>
        <button onClick={zmniejsz} className="counterButton">
          Zmniejsz
        </button>
        <button onClick={zresetuj} className="counterButton">
          Zresetuj
        </button>
        <button onClick={zwieksz} className="counterButton">
          Zwiększ
        </button>
      </div>
      <div>
        <h2>Car List</h2>
        <ul className="carList">
          {carList.map((car, index) => (
            <li
              key={index}
              onClick={() => handleRemoveCar(index)}
              className="carsListElement"
            >
              {car.year} {car.make} {car.model}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <div className="carDeail">
          <input
            type="number"
            value={car.year}
            name="year"
            onChange={handleChangeCar}
            className="inputForm"
          />
          <input
            type="text"
            value={car.make}
            name="make"
            onChange={handleChangeCar}
            className="inputForm"
          />
          <input
            type="text"
            value={car.model}
            name="model"
            onChange={handleChangeCar}
            className="inputForm"
          />
        </div>
        <p>
          {car.year} {car.make} {car.model}
        </p>
        <button className="counterButton" onClick={handleAddCar}>
          Add Car
        </button>
      </div>
    </div>
  );
}

export default Counter;
