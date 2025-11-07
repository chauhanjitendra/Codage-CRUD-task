// src/components/EmployeeTable.jsx
import "../App.css"
export default function EmployeeTable({ employees, onEdit, onDelete, onView }) {
  return (
    <div className="table-container">
      <h2>Employee List</h2>

      {employees.length === 0 ? (
        <p>No employees found. Add one above!</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Job Title</th>
              <th>Job Description</th>
              <th>Job Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, index) => (
              <tr key={index}>
                <td>{emp.firstName}</td>
                <td>{emp.lastName}</td>
                <td>{emp.jobTitle}</td>
                <td>{emp.jobDescription}</td>
                <td>{emp.jobRole}</td>  
                <td className="btn">
                  <button className="btn-view" onClick={() => onView(emp)}>
                    Read
                  </button>
                  <button className="btn-edit" onClick={() => onEdit(index)}>
                    Update
                  </button>
                  <button className="btn-delete "  onClick={() => onDelete(index)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
