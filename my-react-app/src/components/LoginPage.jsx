import React, { useState } from "react";
import "../index.css";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handelSubmit = (e) => {
    e.preventDefault();
    console.log("Sending login credentials to backend...");
    console.log(`Email: ${username} password:${password}`);
  };

  return (
    <div>
      <div className="border border-1 border-dark rounded-2 p-3">
        <h1>Login page</h1>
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="btn btn-primary" type="submit">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
