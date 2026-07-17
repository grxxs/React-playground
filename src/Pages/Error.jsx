import { useRouteError } from "react-router-dom";
import Header from "../Compontents/Header";
import Footer from "../Compontents/Footer";

export default function Error() {
  const error = useRouteError();
  console.log(error);
  return (
    <>
      <Header />
      <div className="mainPage">
        <h3>Ups! Coś poszło nie tak.</h3>
        <p>Wystąpił nieoczekiwany błąd.</p>
        <p>
          <i>{error.status}</i> - <i>{error.statusText}</i>
        </p>
      </div>
      <Footer />
    </>
  );
}
