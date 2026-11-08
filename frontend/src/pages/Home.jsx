import { Link } from "react-router-dom";
import { productData } from "../App";

function Home({ addToCart }) {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6">
              <h1>Discover Amazing Products</h1>
              <p>Shop your favourite products at the best prices.</p>
              <Link to="/products" className="btn btn-primary btn-lg">
                Shop Now
              </Link>
            </div>

            <div className="col-md-6">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
                className="img-fluid rounded"
                alt="Shopping"
              />
            </div>

          </div>
        </div>
      </section>

      <div className="container py-5">
        <h2 className="mb-4">Featured Products</h2>

        <div className="row">
          {productData.slice(0, 4).map(product => (
            <div className="col-md-3 mb-4" key={product.id}>
              <div className="card h-100 product-card">
                <img src={product.image} className="card-img-top product-image" alt={product.name}/>

                <div className="card-body">
                  <h5>{product.name}</h5>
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
    </>
  );
}

export default Home;