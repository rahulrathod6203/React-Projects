import { Link } from "react-router-dom";
import Login from "../auth/Login";
import { useState } from "react";
import Register from "../auth/Register";
import { Button } from "bootstrap";

function HomePage() {
  const [loginPage, setLoginPage] = useState(false);
  return (
    <div className="row">
      <div className="col-8">
        <div className="container">
          <div className="d-flex flex-column justify-content-center align-items-center text-center" style={{ minHeight: "100vh" }}>
            <h1 className="display-4 fw-bold">Welcome to Health Tracker</h1>

            <p className="lead text-muted mt-3 mb-4" style={{ maxWidth: "600px" }}>
              Securely manage your health records, track your progress, and access your information anytime, anywhere.
            </p>

            <div className="d-flex gap-3">
              <button onClick={() => setLoginPage(false)} className="btn btn-primary btn-lg px-4">
                Get Started
              </button>

              <button onClick={() => setLoginPage(true)} className="btn btn-outline-primary btn-lg px-4">
                Login
              </button>
            </div>

            <div className="row mt-5 g-4 w-100 justify-content-center">
              <div className="col-md-3">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body">
                    <h4>🔒 Secure</h4>
                    <p className="text-muted">Your information is protected using modern authentication.</p>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body">
                    <h4>📈 Track</h4>
                    <p className="text-muted">Monitor your health records with an easy-to-use dashboard.</p>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body">
                    <h4>⚡ Fast</h4>
                    <p className="text-muted">Simple, responsive, and built for a smooth experience.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-3">{loginPage ? <Login /> : <Register />}</div>
    </div>
  );
}

export default HomePage;
