import { useEffect, useState } from "react";
import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  getDepartments,
} from "../../api/employeeApi";
import AdminNavbar from "../../components/AdminNavabar";

export default function EmployeeDashboard() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    department: "",
  });
  const [editId, setEditId] = useState(null);

  const fetchEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  const fetchDepartments = async () => {
    const res = await getDepartments();
    setDepartments(res.data);
  };

  useEffect(() => {
    fetchDepartments();
    fetchEmployees();
  }, []);

  const handleAdd = async () => {
    if (!form.name || !form.email || !form.mobile || !form.department) {
      alert("All fields are required");
      return;
    }
    if (form.mobile.length != 10) {
      alert("Mobile number must be 10 digits");
      return;
    }

    if (editId) {
      await updateEmployee(editId, form);
      setEditId(null);
    } else {
      await addEmployee(form);
    }

    setForm({ name: "", email: "", mobile: "", department: "" });
    fetchEmployees();
  };

  const handleEdit = (emp) => {
    setForm({
      name: emp.name,
      email: emp.email,
      mobile: emp.mobile,
      department: emp.department,
    });
    setEditId(emp._id);
    setShowModal(!showModal);
  };

  // const handleDelete = async (id) => {
  //   if (window.confirm("Delete employee?")) {
  //     await deleteEmployee(id);
  //     fetchEmployees();
  //   }
  // };

  return (
    <>
      <AdminNavbar />

      <div className="container mt-4">
        {/* <h3>Admin Dashboard</h3> */}
        <div className="d-flex justify-content-end mb-3">
          <button
            className="btn btn-primary"
            onClick={() => {
              setForm({ name: "", email: "", mobile: "", department: "" });
              setEditId(null);
              setShowModal(true);
            }}
          >
            + Add Employee
          </button>
        </div>

        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile No</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.mobile}</td>
                <td>{emp.department.toUpperCase()}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(emp)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      setDeleteId(emp._id);
                      setShowDeleteModal(true);
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div></div>
      </div>
      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              {/* Modal Header */}
              <div className="modal-header">
                <h5 className="modal-title">
                  {editId ? "Update Employee" : "Add Employee"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              {/* Modal Body */}
              <div className="modal-body">
                <input
                  className="form-control mb-2"
                  placeholder="Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <input
                  className="form-control mb-2"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <input
                  className="form-control mb-2"
                  placeholder="Mobile"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                />

                <select
                  className="form-control mb-2"
                  value={form.department}
                  onChange={(e) =>
                    setForm({ ...form, department: e.target.value })
                  }
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>

              {/* Modal Footer */}
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  onClick={async () => {
                    await handleAdd();
                    setShowModal(false);
                  }}
                >
                  {editId ? "Update" : "Add"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {showDeleteModal && (
        <>
          <div className="modal fade show d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                {/* Header */}
                <div className="modal-header">
                  <h5 className="modal-title text-danger">Confirm Delete</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowDeleteModal(false)}
                  ></button>
                </div>

                {/* Body */}
                <div className="modal-body">
                  <p>Are you sure you want to delete this employee?</p>
                </div>

                {/* Footer */}
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowDeleteModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={async () => {
                      await deleteEmployee(deleteId);
                      setShowDeleteModal(false);
                      fetchEmployees();
                    }}
                  >
                    Yes, Delete
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* backdrop */}
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
}
