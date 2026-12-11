import { useEffect, useState } from "react";

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/employees")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch employees");
        }
        return res.json();
      })
      .then((data) => {
        setEmployees(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Employee Management</h1>

      <h3>Our Employees</h3>

      {loading && <p>Loading employees...</p>}

      {error && <p>{error}</p>}

      {employees.map((employee) => (
        <div
          key={employee.id}
          style={{
            padding: "15px",
            margin: "10px 0",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        >
          <h3>{employee.name}</h3>
          <p>{employee.role}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
