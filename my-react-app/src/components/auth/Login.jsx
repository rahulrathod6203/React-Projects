import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const handelSubmit = async (e) => {
    e.preventDefault();
    const credentials = { email: username, password: password };

    try {
      const response = await axios.post("http://localhost:9090/api/v1/auth/login", credentials);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.user.role);
      localStorage.setItem("email", response.data.user.email);

      navigate("/dashboard");
    } catch (error) {
      setErrorMessage(error.response.data.message);
    }
    setUsername("");
    setPassword("");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="border rounded-4 p-5 shadow-lg" style={{ width: "500px" }}>
        <h2 className="text-center">Login Page</h2>
        <hr />
        <p className="  text-danger">{errorMessage}</p>
        <form onSubmit={handelSubmit}>
          <div className="mb-3">
            <label className="form-label" htmlFor="username">
              Username
            </label>
            <input
              required
              className="form-control"
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="password">
              Password
            </label>

            <input
              required
              className="form-control"
              type="password"
              name="password"
              id="password"
              placeholder="Enter your password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="btn btn-primary w-100" type="submit">
            Login
          </button>
          {/* <p className="text-primary mt-2 text-center">
            Don't have an account? <a href="/register"> Register here</a>
          </p> */}
        </form>
      </div>
    </div>
  );
};

export default Login;
