import { Link, useParams } from "react-router-dom";
import { productData } from "../App";

function ProductDetails({ addToCart }) {
  const { id } = useParams();

  const product = productData.find(
    item => item.id === Number(id)
  );

  if (!product) return <div className="container py-5">Product not found</div>;

  return (
    <div className="container py-5">
      <div className="row align-items-center">

        <div className="col-md-6">
          <img src={product.image} className="img-fluid rounded" alt={product.name}/>
        </div>

        <div className="col-md-6">
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <h3 className="text-primary">₹{product.price}</h3>

          <button
            className="btn btn-primary me-2"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <Link to="/cart" className="btn btn-outline-primary">
            View Cart
          </Link>
        </div>

      </div>
    </div>
  );
}

export default ProductDetails;