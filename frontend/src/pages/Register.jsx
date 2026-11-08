import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const submit = e => {
    e.preventDefault();
    alert("Demo Registration Successful!");
    navigate("/login");
  };

  return (
    <div className="container py-5">
      <div className="auth-box">
        <h2>Create Account</h2>

        <form onSubmit={submit}>
          <input className="form-control mb-3" placeholder="Full Name" required/>
          <input className="form-control mb-3" type="email" placeholder="Email" required/>
          <input className="form-control mb-3" type="password" placeholder="Password" minLength="4" required/>

          <button className="btn btn-primary w-100">
            Register
          </button>
        </form>

        <p className="mt-3">
          Already have account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;