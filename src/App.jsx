// src/App.jsx
import { useState, useEffect } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import EmployeeModal from "./components/EmployeeModal";

export default function App() {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem("employees");
    return saved ? JSON.parse(saved) : [];
  });

  const [editingIndex, setEditingIndex] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  // CREATE
  const handleAddEmployee = (employee) => {
    setEmployees([...employees, employee]);
  };

  // VIEW (open modal)
  const handleViewEmployee = (employee) => {
    setSelectedEmployee(employee);
  };

  // CLOSE MODAL
  const closeModal = () => {
    setSelectedEmployee(null);
  };

  // UPDATE
  const handleUpdateEmployee = (updatedEmployee) => {
    const updated = employees.map((emp, i) =>
      i === editingIndex ? updatedEmployee : emp
    );
    setEmployees(updated);
    setEditingIndex(null);
  };

  // DELETE
  const handleDeleteEmployee = (index) => {
    const updated = employees.filter((_, i) => i !== index);
    setEmployees(updated);
  };

  // EDIT
  const handleEditEmployee = (index) => {
    setEditingIndex(index);
  };

  return (
    <div className="container">
      <h1 className="pb-5 text-2xl font-bold">
        👨 Employee Management CRUD 👨
      </h1>

      <EmployeeForm
        onAdd={handleAddEmployee}
        onUpdate={handleUpdateEmployee}
        editingEmployee={employees[editingIndex]}
      />

      <EmployeeTable
        employees={employees}
        onEdit={handleEditEmployee}
        onDelete={handleDeleteEmployee}
        onView={handleViewEmployee}
      />

      {selectedEmployee && (
        <EmployeeModal employee={selectedEmployee} onClose={closeModal} />
      )}
    </div>
  );
}
