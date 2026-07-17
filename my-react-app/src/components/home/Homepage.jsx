import { Link } from "react-router-dom";
import Login from "../auth/Login";
import { useState } from "react";
import Register from "../auth/Register";
import { Button } from "bootstrap";

function HomePage() {
  const [loginPage, setLoginPage] = useState(true);

  return (
    <div className="row mx-0" style={{ height: "100vh", overflow: "hidden" }}>
      <div className="col-7">
        <div className="container h-100">
          <div className="d-flex flex-column justify-content-center align-items-center text-center h-100">
            <h1 className="display-4 fw-bold">Welcome to Health Tracker</h1>

            <p className="lead text-muted mt-3 mb-4" style={{ maxWidth: "600px" }}>
              Securely manage your health records, track your progress, and access your information anytime, anywhere.
            </p>

            <div className="d-flex gap-3">
              <button onClick={() => setLoginPage(false)} className="btn btn-primary btn-lg px-4">
                Get Started
              </button>

              <button onClick={() => setLoginPage(true)} className="btn btn-primary btn-lg px-4">
                Login
              </button>
            </div>

            <div className="row mt-5 g-4 w-100 justify-content-center">
              <div className="col-md-4">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body d-flex align-items-center">
                    <div className="fs-1 me-3">🔒</div>

                    <div>
                      <h5 className="mb-1">Secure</h5>
                      <p className="text-muted mb-0">Your information is protected using modern authentication.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body d-flex align-items-center">
                    <div className="fs-1 me-3">📈</div>

                    <div>
                      <h5 className="mb-1">Track</h5>
                      <p className="text-muted mb-0">Monitor your health records with an easy-to-use dashboard.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body d-flex align-items-center">
                    <div className="fs-1 me-3">⚡</div>

                    <div>
                      <h5 className="mb-1">Fast</h5>
                      <p className="text-muted mb-0">Simple, responsive, and built for a smooth experience.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-4 d-flex align-items-center">{loginPage ? <Login /> : <Register />}</div>
    </div>
  );
}

export default HomePage;
