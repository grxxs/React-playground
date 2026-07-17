import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="mainHeader">
      <Link to="/">
        <h2>Playground</h2>
      </Link>
      <nav>
        <ul className="navList">
          <li>
            <Link to="/colors">Colors</Link>
          </li>
          <li>
            <Link to="/to-do">ToDo</Link>
          </li>
          <li>
            <Link to="/clock">Clock</Link>
          </li>
          <li>
            <Link to="/snake">Snake</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
