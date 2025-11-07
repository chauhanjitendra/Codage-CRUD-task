// src/components/EmployeeModal.jsx
export default function EmployeeModal({ employee, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>👀 Employee Details</h2>
        <p><strong>First Name:</strong> {employee.firstName}</p>
        <p><strong>Last Name:</strong> {employee.lastName}</p>
        <p><strong>Job Title:</strong> {employee.jobTitle}</p>
        <p><strong>Description:</strong> {employee.jobDescription}</p>
        <p><strong>Role:</strong> {employee.jobRole}</p>

        <button className="btn-close" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
