import { Link } from "react-router-dom";
import NavCard from "./Compontents/NavCard";
import { useEffect } from "react";

export default function MainPage() {
  useEffect(() => {
    document.title = "React playground";
  }, []);

  return (
    <div className="mainPage">
      <h1>Some mini-projects:</h1>
      <div className="mainNavWrapper">
        <Link to="/colors">
          <NavCard name="color" componentName="Colors" />
        </Link>
        <Link to="/to-do">
          <NavCard name="todo" componentName="ToDo" />
        </Link>
        <Link to="/clock">
          <NavCard name="clock" componentName="Clock" />
        </Link>
        <Link to="/snake">
          <NavCard name="snake" componentName="Snake" />
        </Link>
      </div>
    </div>
  );
}
