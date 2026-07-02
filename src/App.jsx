import "./App.css";

import Navbar from "./components/Navbar";
import DashboardCard from "./components/DashboardCard";
import EmployeeCard from "./components/EmployeeCard";

function App() {
  const dashboard = [
    {
      title: "Employees",
      value: 120,
      color: "#3b82f6",
    },
    {
      title: "Projects",
      value: 18,
      color: "#10b981",
    },
    {
      title: "Tasks",
      value: 245,
      color: "#f59e0b",
    },
    {
    title: "Attendance",
    value: "96%",
    color: "#8b5cf6",
    },
  ];

  const employees = [
    {
      name: "Praveen",
      position: "Frontend Developer",
      department: "Development",
    },
    {
      name: "Girish",
      position: "UI Designer",
      department: "Design",
    },
    {
      name: "Vinay",
      position: "Backend Developer",
      department: "Development",
    },
    {
      name: "Swetha",
      position: "HR Manager",
      department: "Human Resources",
    },
  ];

  return (
    <div>

      <Navbar />

      <div className="container">

        <h1>Employee Dashboard</h1>

        <div className="dashboard-grid">
          {dashboard.map((item, index) => (
            <DashboardCard
              key={index}
              title={item.title}
              value={item.value}
              color={item.color}
            />
          ))}
        </div>

        <h2>Employees</h2>

        <div className="employee-grid">
          {employees.map((employee, index) => (
            <EmployeeCard
              key={index}
              name={employee.name}
              position={employee.position}
              department={employee.department}
            />
          ))}
        </div>

      </div>

    </div>
  );
}

export default App;