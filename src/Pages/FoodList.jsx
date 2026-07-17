import Greetings from "../Compontents/Greetings.jsx";
import Foods from "../Compontents/Foods.jsx";

export default function FoodList() {
  const foodsList1 = [
    { id: 1, name: "orange", cal: 34 },
    { id: 2, name: "avocado", cal: 98 },
    { id: 3, name: "pizza", cal: 150 },
    { id: 4, name: "tomato", cal: 54 },
    { id: 5, name: "banana", cal: 87 },
    { id: 6, name: "beer", cal: 13 },
  ];

  const foodsList2 = [
    { id: 7, name: "engine oil", cal: 231 },
    { id: 8, name: "uranium", cal: 9101 },
    { id: 9, name: "azbestos", cal: 467 },
    { id: 10, name: "beetroot", cal: 43 },
    { id: 11, name: "dirt", cal: 4 },
    { id: 12, name: "water", cal: 0 },
  ];
  return (
    <div className="main">
      <div className="foodsWrapper">
        <Greetings isLoggedIn={true} userName="grxss" />
        <div className="foodsListWrapper">
          {foodsList1.length > 0 && (
            <Foods items={foodsList1} category="Best food for your skin" />
          )}
          {foodsList2.length > 0 && (
            <Foods items={foodsList2} category="Worst food for your skin" />
          )}
        </div>
      </div>
    </div>
  );
}
