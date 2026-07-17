import Card from "../Compontents/Card";

export default function Cards() {
  const userData = [
    {
      name: "John",
      desc: "I am an engineer",
      age: 27,
    },
    {
      name: "Anna",
      desc: "I really love smart people",
      age: 21,
    },
    {
      name: "Charlie",
      desc: "Lets talk about Kirkyfication",
      age: 31,
    },
    {
      name: "Unknown",
    },
  ];
  return (
    <div className="main">
      <div className="cardsWrapper">
        {userData.map((user) => (
          <Card
            key={user.name}
            userName={user.name}
            userDesc={user.desc}
            userAge={user.age}
          />
        ))}
      </div>
    </div>
  );
}
