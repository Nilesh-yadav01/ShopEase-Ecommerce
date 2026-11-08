import { Link, useLocation } from "react-router-dom";

function OrderSuccess() {
  const { state } = useLocation();

  return (
    <div className="container py-5 text-center">
      <h1 className="text-success">✓ Order Successful!</h1>
      <p>Thank you for shopping with ShopEase.</p>

      {state?.order?.id && <p>Order ID: {state.order.id}</p>}

      <Link to="/products" className="btn btn-primary">
        Continue Shopping
      </Link>
    </div>
  );
}

export default OrderSuccess;