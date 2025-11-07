// src/components/EmployeeForm.jsx
import { useState, useEffect } from "react";

export default function EmployeeForm({ onAdd, onUpdate, editingEmployee }) {
  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    jobTitle: "",
    jobDescription: "",
    jobRole: "",
  });

  useEffect(() => {
    if (editingEmployee) {
      setEmployee(editingEmployee);
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingEmployee) {
      onUpdate(employee); // 🔁 Update existing employee
    } else {
      onAdd(employee); // ➕ Add new employee
    }

    // Clear form after submit
    setEmployee({
      firstName: "",
      lastName: "",
      jobTitle: "",
      jobDescription: "",
      jobRole: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2 className="text-sm">{editingEmployee ? "Edit Employee" : "Add Employee"}</h2>

      <input
        type="text"
        name="firstName"
        placeholder="First Name"
        className="outline-none"
        value={employee.firstName}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="lastName"
        placeholder="Last Name"
        className="outline-none"
        value={employee.lastName}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="jobTitle"
        placeholder="Job Title"
        className="outline-none"
        value={employee.jobTitle}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="jobDescription"
        placeholder="Job Description"
        className="outline-none"
        value={employee.jobDescription}
        onChange={handleChange}
      />
      <select
        name="jobRole"
        value={employee.jobRole}
        onChange={handleChange}
        required
      >
        <option value="">Select Role</option>
        <option value="Junior">Junior</option>
        <option value="Mid">Mid</option>
        <option value="Senior">Senior</option>
        <option value="Lead">Lead</option>
      </select>

      <button type="submit">
        {editingEmployee ? "Update Employee" : "Add Employee"}
      </button>
    </form>
  );
}
