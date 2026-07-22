import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./AddEmployee.css";

function AddEmployee({ fetchEmployees }) {

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post("http://localhost:5000/api/employees/add", {
        name,
        department,
        email
      });

      Swal.fire({
        icon: "success",
        title: "Employee Added Successfully",
        timer: 1500,
        showConfirmButton: false
      });

      setName("");
      setDepartment("");
      setEmail("");

      // Refresh employee list
      fetchEmployees();

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Employee not added"
      });

    }

  };

  return (
    <div className="container">

      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">
          Add Employee
        </button>

      </form>

    </div>
  );
}

export default AddEmployee;