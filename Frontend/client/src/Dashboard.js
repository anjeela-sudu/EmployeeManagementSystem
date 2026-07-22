
import React, { useEffect, useState } from "react";
import axios from "axios";
import AddEmployee from "./AddEmployee";
import EmployeeList from "./EmployeeList";
import "./Dashboard.css";

function Dashboard() {

  const username = localStorage.getItem("username");

  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/employees");
      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };
return (
  <div className="dashboard">

    <nav className="navbar">
      <h2>Employee Management System</h2>

      <div className="nav-right">
        <h4>Welcome {username}</h4>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>

    <div className="cards">

      <div className="card">
        <h3>Total Employees</h3>
        <h1>{employees.length}</h1>
      </div>

      <div className="card">
        <h3>Departments</h3>
        <h1>{new Set(employees.map(emp => emp.department)).size}</h1>
      </div>

    </div>

    <AddEmployee fetchEmployees={fetchEmployees} />

    <EmployeeList
      employees={employees}
      fetchEmployees={fetchEmployees}
    />

  </div>
);
}

export default Dashboard;