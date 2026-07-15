import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  const handelSubmit = async (e) => {
    e.preventDefault();
    const credentials = { email: username, password: password };

    try {
      const response = await axios.post("http://localhost:9090/api/v1/auth/register", credentials);
      console.log(response.data);
      setErrorMessage("");
      alert("Registration successfull!");
    } catch (error) {
      console.log(error.response.data);

      setErrorMessage(error.response.data.message);
    }
    setUsername("");
    setPassword("");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="border rounded-4 p-5 shadow-lg" style={{ width: "500px" }}>
        <h2 className="text-center">Register Page</h2>
        <hr />
        <p className="  text-danger">{errorMessage}</p>
        <form onSubmit={handelSubmit}>
          <div className="mb-3">
            <label className="form-label" htmlFor="username">
              Enter Username
            </label>
            <input
              required
              className="form-control"
              type="email"
              name="email"
              id="email"
              placeholder="Enter your username or email..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="password">
              Enter Password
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

          <div>
            <button className="btn btn-primary w-100" type="submit">
              Register
            </button>
          </div>

          {/* <p className="text-secondary mt-2 text-center">
            Already have an account? <a href="#">Login</a>
          </p> */}
        </form>
      </div>
    </div>
  );
};

export default Register;
