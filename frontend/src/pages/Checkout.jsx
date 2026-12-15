
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout({ cart, total, placeOrder }) {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: ""
  });

  const handleChange = e => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submit = async e => {
    e.preventDefault();

    if (!cart.length) return;

    try {
      setLoading(true);
      setError("");

      const order = await placeOrder(form);

      navigate("/order-success", {
        state: { order }
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!cart.length) {
    return (
      <div className="container py-5">
        Your cart is empty.
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2>Checkout</h2>

      <form onSubmit={submit} className="checkout-form">

        <input
          className="form-control mb-3"
          name="customerName"
          placeholder="Full Name"
          required
          value={form.customerName}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="email"
          name="email"
          placeholder="Email"
          required
          value={form.email}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="phone"
          placeholder="10 Digit Mobile Number"
          pattern="[0-9]{10}"
          required
          value={form.phone}
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          name="address"
          placeholder="Delivery Address"
          required
          value={form.address}
          onChange={handleChange}
        />

        <h4>Total Amount: ₹{total}</h4>

        {error && (
          <div className="alert alert-danger mt-3">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-success w-100 mt-3"
          disabled={loading}
        >
          {loading ? "Placing Order..." : "Place Order"}
        </button>

      </form>
    </div>
  );
}

export default Checkout;
