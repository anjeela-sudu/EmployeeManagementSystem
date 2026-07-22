import AddEmployee from "./AddEmployee";
import EmployeeList from "./EmployeeList";
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {

  const ProtectedRoute = ({ children }) => {

    const token = localStorage.getItem("token");

    return token ? children : <Navigate to="/" />;

  };


  return (
    <BrowserRouter>
  <Routes>
    <Route path="/" element={<Login />} />

    <Route
      path="/dashboard"
      element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      }
    />
  </Routes>
</BrowserRouter>
  );
}

export default App;