import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginAdmin } from "../../api/authApi";
import "./auth.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await loginAdmin({ email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("admin",JSON.stringify({
        name: res.data.name,
        email: res.data.email
      }))
      const payload = JSON.parse(atob(res.data.token.split(".")[1]));
      localStorage.setItem("role", payload.role);
      navigate("/admin/dashboard");
    } catch (err) {
  if (err.response) {
    // Backend error
    alert(err.response.data.message);
  } else {
    // Network / server error
    alert("Server not reachable. Please try again.");
  }
}
  };

  return (
    <>
 <div className="auth-wrapper d-flex align-items-center justify-content-center">
      <div className="card auth-card p-4 shadow-sm">
        <h4 className="text-center mb-2 login-heading">Hi, Welcome Back</h4>
        <p className="text-center text-muted mb-4">
          Enter your credentials to continue
        </p>

        <div className="mb-3">
          <label className="form-label">Email Address</label>
          <input type="email" className="form-control" onChange={(e) => setEmail(e.target.value)}/>
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" onChange={(e) => setPassword(e.target.value)} />
        </div>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className="form-check">
            <input className="form-check-input" type="checkbox" />
            <label className="form-check-label">Keep me logged in</label>
          </div>
          <a href="#" className="text-decoration-none forgot-pass">
            Forgot Password?
          </a>
        </div>

        <button className="btn auth-btn text-white w-100 mb-3" onClick={handleLogin}>
          Sign In
        </button>

        <p className="text-center mb-0">
          <Link to="/register" className="sign-in">Don't have an account?</Link>
        </p>
      </div>
    </div>
    </>
    
  );
}
