import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const submit = e => {
    e.preventDefault();
    alert("Demo Login Successful!");
    navigate("/");
  };

  return (
    <div className="container py-5">
      <div className="auth-box">
        <h2>Login</h2>

        <form onSubmit={submit}>
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Email Address"
            required
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            required
          />

          <button className="btn btn-primary w-100">
            Login
          </button>
        </form>

        <p className="mt-3">
          New User? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;