<<<<<<< HEAD
import { Link } from "react-router-dom";

function Dashboard() {
  const employees = JSON.parse(
    localStorage.getItem("employees") || "[]"
  );

  return (
    <div>
      <h1>Dashboard</h1>

      <h3>Total Employees : {employees.length}</h3>

      <h3>Active Employees : {employees.length}</h3>

      <h3>Total Departments : 2</h3>

      <br />

      <Link to="/employees">
        Employees
      </Link>

      <br />
      <br />

      <Link to="/profile">
        Profile
      </Link>
    </div>
  );
}

=======
import { Link } from "react-router-dom";

function Dashboard() {
  const employees = JSON.parse(
    localStorage.getItem("employees") || "[]"
  );

  return (
    <div>
      <h1>Dashboard</h1>

      <h3>Total Employees : {employees.length}</h3>

      <h3>Active Employees : {employees.length}</h3>

      <h3>Total Departments : 2</h3>

      <br />

      <Link to="/employees">
        Employees
      </Link>

      <br />
      <br />

      <Link to="/profile">
        Profile
      </Link>
    </div>
  );
}

>>>>>>> 6e197d96c547dd9441d74c16337124c9802e7a86
export default Dashboard;