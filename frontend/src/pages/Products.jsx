import { useState } from "react";
import { Link } from "react-router-dom";
import { productData } from "../App";

function Products({ addToCart }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = productData.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || product.category === category)
  );

  return (
    <div className="container py-5">
      <h2>All Products</h2>

      <div className="row my-4">
        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option>All</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Accessories</option>
          </select>
        </div>
      </div>

      <div className="row">
        {filtered.map(product => (
          <div className="col-md-3 mb-4" key={product.id}>
            <div className="card h-100 product-card">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} className="card-img-top product-image" alt={product.name}/>
              </Link>

              <div className="card-body">
                <h5>{product.name}</h5>
                <p>{product.category}</p>
                <h5 className="text-primary">₹{product.price}</h5>

                <button
                  className="btn btn-primary w-100"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;