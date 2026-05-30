import react from "react";
import { useState, useEffect } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import Login from "./components/login";
import Create from "./components/create";
import Tasks from "./components/tasks";
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Dashboard from './components/dashboard.jsx';
import { useNavigate } from 'react-router-dom';
import DashBoardHome from './components/dashboardhome.jsx'
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const [value, setValue] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  

    const handleChange = (event, newValue) => {
    setValue(newValue);
  };

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Login
        login={onLogin}
        register={onRegister}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        errorMessage={errorMessage}
        value={value}
        handleChange={handleChange}
      />
    ),
  },

 {
  element: <ProtectedRoute />,
  children: [
    {
      element: <Dashboard />,
      children: [
        {
          path: "/dashboard",
          element: <DashBoardHome />
        },
        {
          path: "/tasks",
          element: <Tasks />
        }
      ]
    }
  ]
}
]);


  function onLogin(email, password) {
    console.log(import.meta.env.VITE_API_URL);
    
    if (!email || !password) {
      setErrorMessage("Please enter credentials");
    }
    fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          console.log("success");
          localStorage.setItem("token", data.token);
         window.location.href = "/dashboard"
        } else {
          console.log(data, "data");
        }
      })
      .catch(() => {
        setErrorMessage("Something went wrong");
      });
  }

  function onRegister(email, password) {
    if (!email || !password) {
      setErrorMessage("Please enter credentials");
    }
    fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          console.log("success");
        
        } else {
          console.log(data, "data");
        }
      })
      .catch(() => {
        setErrorMessage("Something went wrong");
      });
  }

  return (
    <>
     <RouterProvider router={router} />
    </>
  );
}

export default App;
