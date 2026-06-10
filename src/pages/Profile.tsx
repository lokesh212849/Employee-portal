<<<<<<< HEAD
import { useState } from "react";

function Employees() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Lokesh",
      email: "lokesh@gmail.com",
      department: "IT",
    },
  ]);

  const addEmployee = () => {
    setEmployees([
      ...employees,
      {
        id: Date.now(),
        name: "New Employee",
        email: "new@gmail.com",
        department: "HR",
      },
    ]);
  };

  const deleteEmployee = (id: number) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
    <div>
      <h1>Employees</h1>

      <button onClick={addEmployee}>
        Add Employee
      </button>

      <table border={1}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>
                <button
                  onClick={() => deleteEmployee(emp.id)}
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

=======
import { useState } from "react";

function Employees() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Lokesh",
      email: "lokesh@gmail.com",
      department: "IT",
    },
  ]);

  const addEmployee = () => {
    setEmployees([
      ...employees,
      {
        id: Date.now(),
        name: "New Employee",
        email: "new@gmail.com",
        department: "HR",
      },
    ]);
  };

  const deleteEmployee = (id: number) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
    <div>
      <h1>Employees</h1>

      <button onClick={addEmployee}>
        Add Employee
      </button>

      <table border={1}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>
                <button
                  onClick={() => deleteEmployee(emp.id)}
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

>>>>>>> 6e197d96c547dd9441d74c16337124c9802e7a86
export default Employees;