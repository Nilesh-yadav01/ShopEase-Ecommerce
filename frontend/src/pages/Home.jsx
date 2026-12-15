
import { Link } from "react-router-dom";
import { productData } from "../App";

function Home({ addToCart }) {
  const categories = [
    {
      name: "Fashion",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
    },
    {
      name: "Electronics",
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600"
    },
    {
      name: "Shoes",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
      name: "Watches",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    }
  ];

  const benefits = [
    ["🚚", "Free Delivery", "On selected orders"],
    ["🔒", "Secure Payment", "Safe checkout"],
    ["↩️", "Easy Returns", "Hassle-free returns"],
    ["🎧", "24/7 Support", "We are here to help"]
  ];

  const reviews = [
    [
      "Rahul Sharma",
      "Great shopping experience. Products are amazing!",
      "⭐⭐⭐⭐⭐"
    ],
    [
      "Priya Singh",
      "Good quality and smooth shopping experience.",
      "⭐⭐⭐⭐⭐"
    ],
    [
      "Rajeev Kumar Yadav",
      "Easy to use website and good product collection.",
      "⭐⭐⭐⭐"
    ],

     [
      "Arpit Kumar ",
      "Easy to use website and Nice  product collection.",
      "⭐⭐⭐⭐"
    ]
  ];

  const trendingProducts = productData.slice(0, 8);
  const bestProducts = productData.slice(0, 4);

  const ProductCard = ({ product }) => (
    <div className="col-md-3 col-6">
      <div className="card home-product-card h-100">
        <Link to="/products">
          <img
            src={product.image}
            className="card-img-top product-image"
            alt={product.name}
          />
        </Link>

        <div className="card-body">
          <h6>{product.name}</h6>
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
  );

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <span className="hero-tag">
                WELCOME TO SHOPEASE
              </span>

              <h1>
                Discover Amazing
                <span> Products</span>
              </h1>

              <p>
                Find your favourite products at amazing prices.
                Shop smarter, shop better with ShopEase.
              </p>

              <Link
                to="/products"
                className="btn btn-primary btn-lg"
              >
                Shop Now →
              </Link>

              <div className="hero-info mt-4">
                <div>
                  <h4>500+</h4>
                  <small>Products</small>
                </div>

                <div>
                  <h4>1000+</h4>
                  <small>Happy Customers</small>
                </div>

                <div>
                  <h4>24/7</h4>
                  <small>Support</small>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
                className="img-fluid hero-image"
                alt="ShopEase shopping"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="container py-4">
        <div className="row text-center g-3">
          {benefits.map((item, index) => (
            <div className="col-md-3 col-6" key={index}>
              <div className="benefit-box">
                <h3>{item[0]}</h3>
                <h6>{item[1]}</h6>
                <small>{item[2]}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container py-5">
        <div className="section-heading">
          <div>
            <small>EXPLORE COLLECTIONS</small>
            <h2>Shop By Category</h2>
          </div>

          <Link to="/products">View All →</Link>
        </div>

        <div className="row g-4">
          {categories.map((category, index) => (
            <div className="col-md-3 col-6" key={index}>
              <Link to="/products" className="category-card">
                <img
                  src={category.image}
                  alt={category.name}
                />

                <div className="category-overlay">
                  <h4>{category.name}</h4>
                  <span>Explore →</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container py-5">
        <div className="section-heading">
          <div>
            <small>HANDPICKED FOR YOU</small>
            <h2>Featured Products</h2>
          </div>

          <Link to="/products">View All →</Link>
        </div>

        <div className="row g-4">
          {productData.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>

      {/* SALE BANNER */}
      <section className="sale-section">
        <div className="container">
          <div className="sale-content">
            <small>LIMITED TIME OFFER</small>
            <h2>Big Shopping Sale!</h2>
            <h3>Up To 50% OFF</h3>

            <p>
              Grab your favourite products before the offer ends.
            </p>

            <Link
              to="/products"
              className="btn btn-light btn-lg"
            >
              Explore Deals →
            </Link>
          </div>
        </div>
      </section>

      {/* TRENDING PRODUCTS */}
      <section className="container py-5">
        <div className="section-heading">
          <div>
            <small>POPULAR RIGHT NOW</small>
            <h2>Trending Products</h2>
          </div>

          <Link to="/products">View All →</Link>
        </div>

        <div className="row g-4">
          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>

      {/* NEW COLLECTION BANNER */}
      <section className="container py-4">
        <div className="extra-banner">
          <div>
            <small>NEW COLLECTION</small>
            <h2>Upgrade Your Lifestyle</h2>
            <p>
              Discover something special for every day.
            </p>

            <Link
              to="/products"
              className="btn btn-dark"
            >
              Shop Collection
            </Link>
          </div>

          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800"
            alt="New collection"
          />
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="container py-5">
        <div className="section-heading">
          <div>
            <small>CUSTOMER FAVOURITES</small>
            <h2>Best Sellers</h2>
          </div>

          <Link to="/products">View All →</Link>
        </div>

        <div className="row g-4">
          {bestProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="review-section py-5">
        <div className="container">
          <div className="text-center mb-4">
            <small>OUR CUSTOMERS</small>
            <h2>What Customers Say</h2>
          </div>

          <div className="row g-4">
            {reviews.map((review, index) => (
              <div className="col-md-4" key={index}>
                <div className="review-card">
                  <h5>{review[0]}</h5>
                  <p>{review[1]}</p>
                  <div>{review[2]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="container py-5">
        <div className="newsletter">
          <h2>Subscribe To Our Newsletter</h2>

          <p>
            Get updates about new products and special offers.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing!");
              e.target.reset();
            }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />

            <button type="submit">
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}

export default Home;
