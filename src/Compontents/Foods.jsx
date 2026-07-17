function Foods({ items, category }) {
  const foodsList = items;
  foodsList.sort((a, b) => a.cal > b.cal);
  const foodsShow = foodsList.map((food) => (
    <li key={food.id}>
      {food.name} - {food.cal} calories
    </li>
  ));

  return (
    <div className="foodList">
      <h3>{category}</h3>
      <ol>{foodsShow}</ol>
    </div>
  );
}
export default Foods;
