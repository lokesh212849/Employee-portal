<<<<<<< HEAD
import { useState, useEffect } from "react";

function Employees() {
  const [search, setSearch] = useState("");

  const [employees, setEmployees] = useState<any[]>(() => {
    const saved = localStorage.getItem("employees");

    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            name: "Lokesh",
            email: "lokesh@gmail.com",
            department: "IT",
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );
  }, [employees]);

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
    setEmployees(
      employees.filter((emp) => emp.id !== id)
    );
  };

  const editEmployee = (id: number) => {
    const newName = prompt(
      "Enter Employee Name"
    );

    if (!newName) return;

    setEmployees(
      employees.map((emp) =>
        emp.id === id
          ? { ...emp, name: newName }
          : emp
      )
    );
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Employees</h1>

      <input
        type="text"
        placeholder="Search Employee"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={addEmployee}>
        Add Employee
      </button>

      <br />
      <br />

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
          {filteredEmployees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>
                <button
                  onClick={() =>
                    editEmployee(emp.id)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() => {
                    if (
                      window.confirm(
                        "Delete Employee?"
                      )
                    ) {
                      deleteEmployee(emp.id);
                    }
                  }}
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
import { useState, useEffect } from "react";

function Employees() {
  const [search, setSearch] = useState("");

  const [employees, setEmployees] = useState<any[]>(() => {
    const saved = localStorage.getItem("employees");

    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            name: "Lokesh",
            email: "lokesh@gmail.com",
            department: "IT",
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );
  }, [employees]);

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
    setEmployees(
      employees.filter((emp) => emp.id !== id)
    );
  };

  const editEmployee = (id: number) => {
    const newName = prompt(
      "Enter Employee Name"
    );

    if (!newName) return;

    setEmployees(
      employees.map((emp) =>
        emp.id === id
          ? { ...emp, name: newName }
          : emp
      )
    );
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Employees</h1>

      <input
        type="text"
        placeholder="Search Employee"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={addEmployee}>
        Add Employee
      </button>

      <br />
      <br />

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
          {filteredEmployees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>
                <button
                  onClick={() =>
                    editEmployee(emp.id)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() => {
                    if (
                      window.confirm(
                        "Delete Employee?"
                      )
                    ) {
                      deleteEmployee(emp.id);
                    }
                  }}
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