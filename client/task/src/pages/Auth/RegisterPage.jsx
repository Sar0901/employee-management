import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerAdmin } from "../../api/authApi";

export default function RegisterPage() {
  const [form, setForm] = useState({});
  const [passwordStrength, setPasswordStrength] = useState(null);

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const payload = {
        name: `${form.fname} ${form.lname}`,
        email: form.email,
        password: form.password,
      };
      await registerAdmin(payload);
      navigate("/login");
    } catch (err) {
      alert(err.response.data.message);
    }
  };
  const getPasswordStrength = (password) => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[@$!%*?&]/.test(password)) score++;

    if (score <= 1) return { label: "Weak", value: 33, color: "bg-danger" };
    if (score === 2 || score === 3)
      return { label: "Medium", value: 66, color: "bg-warning" };
    return { label: "Strong", value: 100, color: "bg-success" };
  };

  return (
    <div className="auth-wrapper d-flex align-items-center justify-content-center">
      <div className="card auth-card p-4 shadow-sm">
        <h4 className="text-center mb-1 sign-up">Sign Up</h4>
        <p className="text-center text-muted mb-4">
          Enter your details to continue
        </p>
        <div
          className=""
          style={{ color: "#121926", textAlign: "center", marginBottom: "8px" }}
        >
          sign up with email address
        </div>

        <div className="row mb-3">
          <div className="col">
            <label className="form-label">First Name</label>
            <input
              className="form-control"
              onChange={(e) => setForm({ ...form, fname: e.target.value })}
            />
          </div>
          <div className="col">
            <label className="form-label">Last Name</label>
            <input
              className="form-control"
              onChange={(e) => setForm({ ...form, lname: e.target.value })}
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            className="form-control"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            onChange={(e) => {
              const value = e.target.value;

              // update form state
              setForm({ ...form, password: value });

              // handle password strength visibility
              if (!value) {
                setPasswordStrength(null); // hide when empty
              } else {
                setPasswordStrength(getPasswordStrength(value));
              }
            }}
          />

          {/* <div className="d-flex mt-3 align-items-center">

          <div className="pass-weak"></div>
          <div className="ms-3 weak">Weak</div> 
          </div> */}
          {passwordStrength && (
            <div className="mt-2">
              <div className="progress" style={{ height: "6px" }}>
                <div
                  className={`progress-bar ${passwordStrength.color}`}
                  style={{ width: `${passwordStrength.value}%` }}
                ></div>
              </div>
              <small className="text-muted">
                Strength: <strong>{passwordStrength.label}</strong>
              </small>
            </div>
          )}
        </div>

        <div className="form-check mb-3">
          <input className="form-check-input" type="checkbox" />
          <label className="form-check-label">
            Agree with <a href="#">Terms & Conditions</a>
          </label>
        </div>

        <button
          className="btn auth-btn text-white w-100 mb-3"
          onClick={handleRegister}
        >
          Sign Up
        </button>

        <Link to="/login" className="sign-in">
          <p className="text-center mb-0 ">Already have an account? </p>
        </Link>
      </div>
    </div>
  );
}
