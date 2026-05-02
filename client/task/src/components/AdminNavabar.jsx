import { useNavigate } from "react-router-dom";

export default function AdminNavbar() {
  const navigate = useNavigate();

  // Get admin data from localStorage (or context)
  const admin = JSON.parse(localStorage.getItem("admin"));
  const adminName = admin?.name || "Admin";
  const firstLetter = adminName.charAt(0).toUpperCase();

  const handleLogout = () => {
    // localStorage.removeItem("token");
    // localStorage.removeItem("admin");
    localStorage.clear()
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-4">
      <span className="navbar-brand fw-bold">Admin Dashboard</span>

      <div className="dropdown">
        <div
          className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
          style={{
            width: "40px",
            height: "40px",
            cursor: "pointer",
          }}
          data-bs-toggle="dropdown"
        >
          {firstLetter}
        </div>

        <ul className="dropdown-menu dropdown-menu-end">
          <li className="dropdown-item-text fw-bold">
            {adminName}
          </li>
          <li><hr className="dropdown-divider" /></li>
          <li>
            <button
              className="dropdown-item text-danger"
              onClick={handleLogout}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
