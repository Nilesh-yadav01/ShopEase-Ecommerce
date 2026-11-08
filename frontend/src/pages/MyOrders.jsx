function MyOrders({ orders }) {
  return (
    <div className="container py-5">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p className="mt-4">No orders found.</p>
      ) : (
        orders.map(order => (
          <div className="card p-3 mb-3" key={order.id}>
            <h5>Order ID: {order.id}</h5>
            <p>Name: {order.customerName}</p>
            <p>Email: {order.email}</p>
            <p>Status: {order.status}</p>
            <h5>Total: ₹{order.total}</h5>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;