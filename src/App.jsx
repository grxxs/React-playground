import Header from "./Compontents/Header.jsx";
import Footer from "./Compontents/Footer.jsx";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

export default App;
