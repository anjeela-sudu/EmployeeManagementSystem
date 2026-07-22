import React from "react";
import axios from "axios";
import Swal from "sweetalert2";

function EmployeeList({ employees, fetchEmployees }) {

  const deleteEmployee = async (id) => {

    const result = await Swal.fire({
      title: "Delete Employee?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete"
    });

    if (!result.isConfirmed) return;

    try {

      await axios.delete(
        `http://localhost:5000/api/employees/delete/${id}`
      );

      Swal.fire(
        "Deleted!",
        "Employee deleted successfully.",
        "success"
      );

      fetchEmployees();

    } catch (error) {

      Swal.fire(
        "Error",
        "Employee not deleted",
        "error"
      );

    }

  };

  return (

    <div className="container">

      <h2>Employee List</h2>

      <table className="table table-bordered table-striped">

        <thead>

          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Email</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {employees.map((emp) => (

            <tr key={emp._id}>

              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.email}</td>

              <td>

                <button className="btn btn-warning btn-sm">
                  Edit
                </button>

                {" "}

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteEmployee(emp._id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default EmployeeList;