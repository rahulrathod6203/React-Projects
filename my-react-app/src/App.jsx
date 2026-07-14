import "./App.css";
import Homepage from "./components/Homepage";
import Header from "./components/Header";
import LoginPage from "./components/LoginPage";

function App() {
  const name = "Rahul";
  return (
    <>
      <Header />
      <section id="center">
        <Homepage></Homepage>
      </section>

      <div className="container">
        <div className="row">
          <div className="col-4"></div>
          <div className="col-4 mt-5">
            <LoginPage />
          </div>
          <div className="col-4"></div>
        </div>
      </div>
    </>
  );
}

export default App;
