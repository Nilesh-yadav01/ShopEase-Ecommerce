function AdminDashboard({ orders }) {
  const revenue = orders.reduce(
    (sum, order) => sum + order.total,
    0
  );

  return (
    <div className="container py-5">
      <h2>Admin Dashboard</h2>

      <div className="row mt-4">

        <div className="col-md-4 mb-3">
          <div className="card p-4">
            <h5>Total Orders</h5>
            <h2>{orders.length}</h2>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-4">
            <h5>Total Revenue</h5>
            <h2>₹{revenue}</h2>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-4">
            <h5>Store Status</h5>
            <h2 className="text-success">Active</h2>
          </div>
        </div>

      </div>

      <h4 className="mt-4">Recent Orders</h4>

      {orders.map(order => (
        <div className="card p-3 mb-2" key={order.id}>
          {order.customerName} - ₹{order.total}
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;