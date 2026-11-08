import { Link } from "react-router-dom";
import { Plus, Minus, Trash2 } from "lucide-react";

function Cart({ cart, total, changeQuantity, removeItem }) {
  return (
    <div className="container py-5">
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center py-5">
          <h4>Your Cart is Empty</h4>
          <Link to="/products" className="btn btn-primary mt-3">
            Shop Now
          </Link>
        </div>
      ) : (
        <>
          {cart.map(item => (
            <div className="card p-3 mb-3" key={item.id}>
              <div className="row align-items-center">

                <div className="col-md-2">
                  <img src={item.image} className="img-fluid rounded" alt={item.name}/>
                </div>

                <div className="col-md-4">
                  <h5>{item.name}</h5>
                  <p>₹{item.price}</p>
                </div>

                <div className="col-md-3">
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => changeQuantity(item.id, -1)}
                  >
                    <Minus size={15}/>
                  </button>

                  <span className="mx-3">{item.quantity}</span>

                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => changeQuantity(item.id, 1)}
                  >
                    <Plus size={15}/>
                  </button>
                </div>

                <div className="col-md-2">
                  ₹{item.price * item.quantity}
                </div>

                <div className="col-md-1">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 size={16}/>
                  </button>
                </div>

              </div>
            </div>
          ))}

          <h3 className="text-end">Total: ₹{total}</h3>

          <div className="text-end">
            <Link to="/checkout" className="btn btn-success btn-lg">
              Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;