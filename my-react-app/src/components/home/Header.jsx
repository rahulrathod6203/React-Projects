import React from "react";

const Header = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-sm navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="javascript:void(0)">
            Logo
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="mynavbar">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <a className="nav-link" href="/">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="javascript:void(0)">
                  Link
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="javascript:void(0)">
                  Link
                </a>
              </li>
            </ul>
            <form className="d-flex me-5">
              <input className="form-control me-2" type="text" placeholder="Search" />
              <button className="btn btn-primary" type="button">
                Search
              </button>
            </form>
            <form className="d-flex">
              <a href="/login" className="btn btn-primary mx-2" type="button">
                Login
              </a>
              <a href="/register" className="btn btn-primary" type="button">
                Register
              </a>
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Header;
