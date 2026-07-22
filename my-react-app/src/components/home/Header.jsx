import React from "react";
import { isLoggedIn, logout } from "../../utils/authUtils";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const logoutUser = () => {
    alert("You are being logged out");
    logout();
    navigate("/");
  };
  return (
    <div>
      <nav className="navbar navbar-expand-sm navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand mx-2" href="javascript:void(0)">
            AuraFlow
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="mynavbar">
            <ul className="navbar-nav me-auto mx-2">
              {isLoggedIn ? (
                <li className="nav-item">
                  <a className="nav-link" href="/dashboard">
                    Dashboard
                  </a>
                </li>
              ) : (
                <li className="nav-item">
                  <a className="nav-link" href="/">
                    Home
                  </a>
                </li>
              )}
              <li className="nav-item">
                <a className="nav-link" href="javascript:void(0)">
                  Help
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="javascript:void(0)">
                  Contact
                </a>
              </li>
            </ul>

            {isLoggedIn() ? (
              <div className="d-flex me-2">
                <a onClick={logoutUser} className="btn btn-danger" type="button">
                  <i className="bi bi-power me-2"></i>
                  Logout
                </a>
              </div>
            ) : (
              <form className="d-flex me-3">
                <input className="form-control me-2" type="text" placeholder="Search" />
                <button className="btn btn-primary" type="button">
                  Search
                </button>
              </form>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Header;
