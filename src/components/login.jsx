import { useState, useEffect } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import "../App.css";

export default function Login({
  login,
  register,
  email,
  setEmail,
  password,
  setPassword,
  errorMessage,
  value,
  handleChange
}){
 
  return (
    <div className="auth-container">
      <div className="auth-card">
        <Tabs value={value} onChange={handleChange} centered>
          <Tab label="Login" />
          <Tab label="Register" />
        </Tabs>

        {value === 0 && (
          <div className="form-container">
            <h2>Login</h2>

            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />

            {errorMessage && <p className="error-text">{errorMessage}</p>}

            <button onClick={() => login(email, password)}>Login</button>
          </div>
        )}

        {value === 1 && (
          <div className="form-container">
            <h2>Register</h2>

            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />

            {errorMessage && <p className="error-text">{errorMessage}</p>}

            <button onClick={() => register(email, password)}>Register
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
