
import { useMemo, useState } from "react";
import { productData } from "../App";

const image = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;

// 80 DEMO PRODUCTS: 10 IN EACH CATEGORY
const productGroups = [
  {
    category: "Fashion",
    icon: "👕",
    products: [
      ["Men Casual Shirt", 799, 1299, 4.5, "photo-1603252109303-2751441dd157"],
      ["Women Summer Dress", 1199, 1999, 4.7, "photo-1515372039744-b8f02a3ae446"],
      ["Men Denim Jacket", 1599, 2499, 4.4, "photo-1551028719-00167b16eac5"],
      ["Women Top", 599, 999, 4.3, "photo-1551163943-3f6a855d1153"],
      ["Men Black T-Shirt", 499, 899, 4.2, "photo-1521572163474-6864f9cf17ab"],
      ["Women Jeans", 999, 1599, 4.5, "photo-1541099649105-f69ad21f3246"],
      ["Men Formal Suit", 2999, 4499, 4.8, "photo-1594938298603-c8148c4dae35"],
      ["Women Ethnic Wear", 1499, 2499, 4.6, "photo-1610030469983-98e550d6193c"],
      ["Men Hoodie", 999, 1799, 4.4, "photo-1556821840-3a63f95609a7"],
      ["Women Winter Coat", 2199, 3299, 4.7, "photo-1548624149-f32c2e7e9b80"]
    ]
  },
  {
    category: "Electronics",
    icon: "📱",
    products: [
      ["Wireless Headphones", 1499, 2499, 4.5, "photo-1505740420928-5e560c06d30e"],
      ["Smartphone", 14999, 19999, 4.6, "photo-1511707171634-5f897ff02aa9"],
      ["Laptop", 45999, 59999, 4.8, "photo-1496181133206-80ce9b88a853"],
      ["Smart Watch", 2499, 3999, 4.3, "photo-1523275335684-37898b6baf30"],
      ["Bluetooth Speaker", 1299, 1999, 4.4, "photo-1608043152269-423dbba4e7e1"],
      ["Digital Camera", 25999, 32999, 4.7, "photo-1516035069371-29a1b244cc32"],
      ["Wireless Earbuds", 999, 1799, 4.2, "photo-1590658268037-6bf12165a8df"],
      ["Gaming Controller", 1999, 2999, 4.5, "photo-1593305841991-05c297ba4575"],
      ["Tablet", 18999, 24999, 4.6, "photo-1544244015-0df4b3ffc6b0"],
      ["Computer Keyboard", 1499, 2299, 4.4, "photo-1587829741301-dc798b83add3"]
    ]
  },
  {
    category: "Shoes",
    icon: "👟",
    products: [
      ["Running Sports Shoes", 1799, 2499, 4.6, "photo-1542291026-7eec264c27ff"],
      ["Men Casual Sneakers", 1499, 2299, 4.5, "photo-1525966222134-fcfa99b8ae77"],
      ["Women White Sneakers", 1899, 2799, 4.4, "photo-1600185365483-26d7a4cc7519"],
      ["Men Formal Shoes", 2199, 3299, 4.7, "photo-1614252235316-8c857d38b5f4"],
      ["Women High Heels", 1599, 2499, 4.3, "photo-1543163521-1bf539c55dd2"],
      ["Sports Training Shoes", 1999, 2999, 4.5, "photo-1539185441755-769473a23570"],
      ["Men Leather Boots", 2699, 3999, 4.6, "photo-1608256246200-53e635b5b65f"],
      ["Women Sandals", 899, 1499, 4.2, "photo-1562273138-f46be4ebdf33"],
      ["Walking Shoes", 1299, 1999, 4.4, "photo-1495555961986-6d4c1ecb7be3"],
      ["Classic Loafers", 1799, 2699, 4.5, "photo-1531310197839-ccf54634509e"]
    ]
  },
  {
    category: "Watches",
    icon: "⌚",
    products: [
      ["Classic Black Watch", 2499, 3999, 4.6, "photo-1523275335684-37898b6baf30"],
      ["Luxury Silver Watch", 3999, 5999, 4.8, "photo-1524805444758-089113d48a6d"],
      ["Digital Sports Watch", 1799, 2799, 4.4, "photo-1508685096489-7aacd43bd3b1"],
      ["Women Rose Gold Watch", 2999, 4499, 4.5, "photo-1547996160-81dfa63595aa"],
      ["Men Leather Strap Watch", 2199, 3299, 4.5, "photo-1524592094714-0f0654e20314"],
      ["Smart Fitness Watch", 3499, 4999, 4.7, "photo-1434493789847-2f02dc6ca35d"],
      ["Minimal White Watch", 1999, 2999, 4.3, "photo-1508057198894-247b23fe5ade"],
      ["Golden Classic Watch", 4599, 6999, 4.8, "photo-1614164185128-e4ec99c436d7"],
      ["Fashion Couple Watch", 3199, 4999, 4.4, "photo-1523170335258-f5ed11844a49"],
      ["Premium Metal Watch", 5299, 7999, 4.7, "photo-1548171915-e79a380a2a4b"]
    ]
  },
  {
    category: "Accessories",
    icon: "🎒",
    products: [
      ["Leather Backpack", 1299, 1999, 4.5, "photo-1553062407-98eeb64c6a62"],
      ["Women's Handbag", 1799, 2799, 4.6, "photo-1584917865442-de89df76afd3"],
      ["Classic Sunglasses", 699, 1199, 4.3, "photo-1511499767150-a48a237f0083"],
      ["Leather Wallet", 599, 999, 4.4, "photo-1627123424574-724758594e93"],
      ["Travel Backpack", 1599, 2499, 4.5, "photo-1622560480654-d96214fdc887"],
      ["Fashion Belt", 499, 899, 4.2, "photo-1553062407-98eeb64c6a62"],
      ["Premium Cap", 399, 699, 4.1, "photo-1521369909029-2afed882baee"],
      ["Travel Duffel Bag", 1899, 2999, 4.6, "photo-1553062407-98eeb64c6a62"],
      ["Fashion Scarf", 599, 999, 4.3, "photo-1601924994987-69e26d50dc26"],
      ["Silver Bracelet", 799, 1299, 4.4, "photo-1611591437281-460bfbe1220a"]
    ]
  },
  {
    category: "Beauty",
    icon: "💄",
    products: [
      ["Beauty Makeup Kit", 999, 1599, 4.5, "photo-1596462502278-27bfdc403348"],
      ["Lipstick Set", 599, 999, 4.4, "photo-1586495777744-4413f21062fa"],
      ["Skin Care Cream", 499, 799, 4.3, "photo-1608248543803-ba4f8c70ae0b"],
      ["Perfume for Women", 1499, 2299, 4.7, "photo-1541643600914-78b084683601"],
      ["Perfume for Men", 1299, 1999, 4.6, "photo-1594035910387-fea47794261f"],
      ["Face Serum", 699, 1099, 4.5, "photo-1601049541289-9b1b7bbbfe19"],
      ["Makeup Brushes", 399, 699, 4.2, "photo-1522335789203-aabd1fc54bc9"],
      ["Nail Polish Set", 299, 499, 4.1, "photo-1632345031435-8727f6897d53"],
      ["Hair Care Kit", 899, 1399, 4.4, "photo-1527799820374-dcf8d9d4a388"],
      ["Beauty Face Mask", 349, 599, 4.3, "photo-1556229010-6c3f2c9ca5f8"]
    ]
  },
  {
    category: "Home & Kitchen",
    icon: "🏠",
    products: [
      ["Modern Table Lamp", 999, 1599, 4.5, "photo-1507473885765-e6ed057f782c"],
      ["Kitchen Cookware Set", 2499, 3499, 4.7, "photo-1556911220-bff31c812dba"],
      ["Coffee Maker", 1999, 2999, 4.5, "photo-1495474472287-4d71bcdd2085"],
      ["Dinner Plate Set", 1299, 1999, 4.3, "photo-1603199506016-b9a594b593c0"],
      ["Decorative Plant Pot", 499, 799, 4.2, "photo-1485955900006-10f4d324d411"],
      ["Modern Sofa", 15999, 21999, 4.8, "photo-1555041469-a586c61ea9bc"],
      ["Kitchen Storage Jars", 699, 1099, 4.4, "photo-1495521821757-a1efb6729352"],
      ["Wall Clock", 899, 1399, 4.3, "photo-1563861826100-9cb868fdbe1c"],
      ["Bedside Table", 2999, 3999, 4.5, "photo-1505693416388-ac5ce068fe85"],
      ["Water Bottle", 399, 699, 4.2, "photo-1602143407151-7111542de6e8"]
    ]
  },
  {
    category: "Sports",
    icon: "⚽",
    products: [
      ["Football", 599, 999, 4.5, "photo-1574629810360-7efbbe195018"],
      ["Cricket Bat", 1499, 2299, 4.6, "photo-1531415074968-036ba1b575da"],
      ["Basketball", 799, 1299, 4.4, "photo-1519861531473-9200262188bf"],
      ["Yoga Mat", 699, 1099, 4.5, "photo-1592432678016-e910b452f9a2"],
      ["Gym Dumbbells", 1299, 1999, 4.7, "photo-1583454110551-21f2fa2afe61"],
      ["Badminton Racket", 999, 1599, 4.3, "photo-1626224583764-f87db24ac4ea"],
      ["Cycling Helmet", 899, 1399, 4.4, "photo-1558618666-fcd25c85cd64"],
      ["Skipping Rope", 299, 499, 4.2, "photo-1518611012118-696072aa579a"],
      ["Sports Gym Bag", 999, 1499, 4.5, "photo-1622560480654-d96214fdc887"],
      ["Fitness Exercise Ball", 799, 1199, 4.3, "photo-1599058917212-d750089bc07c"]
    ]
  }
];

// Convert all categories into product objects
const demoProducts = productGroups.flatMap((group) =>
  group.products.map((item, index) => ({
    id: `${group.category}-${index + 1}`,
    name: item[0],
    price: item[1],
    oldPrice: item[2],
    rating: item[3],
    image: image(item[4]),
    category: group.category,
    stock: 10 + index,
    description: `${item[0]} from ShopEase. Explore quality and style at an affordable price.`,
    isDemo: true
  }))
);

function Products({ addToCart }) {
  const existingProducts = Array.isArray(productData) ? productData : [];

  // Demo products + existing products
  const allProducts = [...demoProducts, ...existingProducts];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

    const [saving, setSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState("");

    const saveDemoProductsToDatabase = async () => {
    try {
      setSaving(true);
      setSaveMessage("");

      const response = await fetch(
        "http://localhost:5000/api/products/bulk",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            products: demoProducts
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Products save nahi hue");
      }

      setSaveMessage(
        `${data.inserted} new products saved. ${data.alreadyExisting} products already existed.`
      );

    } catch (error) {
      setSaveMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  const [maxPrice, setMaxPrice] = useState(100000);
  const [wishlist, setWishlist] = useState([]);
  const [showWishlist, setShowWishlist] = useState(false);

  const categories = [
    { name: "All", icon: "🛍️" },
    ...productGroups.map((group) => ({
      name: group.category,
      icon: group.icon
    }))
  ];

  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    if (showWishlist) {
      result = result.filter((product) =>
        wishlist.includes(product.id ?? product._id)
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((product) =>
        `${product.name} ${product.category}`
          .toLowerCase()
          .includes(query)
      );
    }

    if (category !== "All") {
      result = result.filter(
        (product) =>
          (product.category || "").toLowerCase() ===
          category.toLowerCase()
      );
    }

    result = result.filter(
      (product) => Number(product.price) <= maxPrice
    );

    if (sortBy === "low") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sortBy === "high") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    if (sortBy === "rating") {
      result.sort(
        (a, b) => Number(b.rating || 0) - Number(a.rating || 0)
      );
    }

    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [allProducts, search, category, sortBy, maxPrice, wishlist, showWishlist]);

  const toggleWishlist = (id) => {
    setWishlist((old) =>
      old.includes(id)
        ? old.filter((item) => item !== id)
        : [...old, id]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSortBy("default");
    setMaxPrice(100000);
    setShowWishlist(false);
  };

  return (
    <div className="shopease-products">

      {/* HERO BANNER */}
      <section className="product-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-7">
              <span className="product-hero-label">
                SHOP SMARTER WITH SHOPEASE
              </span>
              <h1>Everything You Need, All In One Place</h1>
              <p>
                Explore fashion, electronics, shoes, watches,
                beauty products, kitchen essentials and much more.
              </p>
              <a href="#product-list" className="btn btn-light btn-lg">
                Shop Now →
              </a>
            </div>
            <div className="col-md-5 mt-4 mt-md-0">
              <img
                src={image("photo-1441986300917-64674bd600d8")}
                alt="ShopEase shopping collection"
                className="img-fluid product-hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="container py-4">
        <div className="row g-3 text-center">
          {[
            ["🚚", "Free Delivery", "Selected orders"],
            ["🔒", "Secure Payment", "Safe checkout"],
            ["↩️", "Easy Returns", "Simple process"],
            ["🎧", "Customer Support", "We are here to help"]
          ].map((item) => (
            <div className="col-md-3 col-6" key={item[1]}>
              <div className="product-benefit">
                <h3>{item[0]}</h3>
                <h6>{item[1]}</h6>
                <small>{item[2]}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORY CARDS */}
      <section className="container py-5">
        <div className="product-heading">
          <div>
            <small>EXPLORE OUR STORE</small>
            <h2>Shop By Category</h2>
          </div>
        </div>

        <div className="row g-3">
          {productGroups.map((group) => (
            <div className="col-lg-3 col-md-4 col-6" key={group.category}>
              <button
                className={`product-category-card ${
                  category === group.category ? "active" : ""
                }`}
                onClick={() => {
                  setCategory(group.category);
                  setShowWishlist(false);
                }}
              >
                <span>{group.icon}</span>
                <strong>{group.category}</strong>
                <small>10 Products</small>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED CATEGORY BANNERS */}
      <section className="container pb-5">
        <div className="row g-3">
          <div className="col-md-6">
            <div className="product-promo fashion-promo">
              <div>
                <small>NEW COLLECTION</small>
                <h3>Fashion For Everyone</h3>
                <button
                  className="btn btn-dark"
                  onClick={() => setCategory("Fashion")}
                >
                  Explore Fashion
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="product-promo electronics-promo">
              <div>
                <small>UPGRADE YOUR TECH</small>
                <h3>Latest Electronics</h3>
                <button
                  className="btn btn-dark"
                  onClick={() => setCategory("Electronics")}
                >
                  Explore Electronics
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER AND PRODUCTS */}
      <section className="container py-4" id="product-list">
        <div className="product-heading">
          <div>
            <small>OUR COLLECTION</small>
            <h2>
              {showWishlist
                ? "My Wishlist"
                : category === "All"
                  ? "All Products"
                  : category}
            </h2>
            <p className="text-muted">
              Explore our collection of products.
            </p>
          </div>
        </div>

        {/* SEARCH */}
        <div className="product-filter-panel">
          <div className="row g-3">
            <div className="col-lg-5">
              <input
                type="search"
                className="form-control"
                placeholder="🔍 Search fashion, shoes, watches..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="col-lg-3">
              <select
                className="form-select"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setShowWishlist(false);
                }}
              >
                {categories.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.icon} {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-lg-3">
              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Sort: Default</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

            <div className="col-lg-1">
              <button
                className="btn btn-outline-danger w-100"
                onClick={clearFilters}
                title="Clear filters"
              >
                ✕
              </button>
            </div>
          </div>

          {/* PRICE FILTER */}
          <div className="mt-4">
            <div className="d-flex justify-content-between">
              <strong>Maximum Price</strong>
              <strong>₹{maxPrice.toLocaleString("en-IN")}</strong>
            </div>
            <input
              type="range"
              className="form-range"
              min="0"
              max="100000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>
        </div>

        {/* WISHLIST BUTTON AND COUNT */}
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 my-4">
          <p className="mb-0">
            <strong>{filteredProducts.length}</strong> products found
          </p>

          <button
            className="btn btn-success"
            onClick={saveDemoProductsToDatabase}
            disabled={saving}
          >
           {saving ? "Saving..." : "💾 Save 80 Products to MongoDB"}
          </button>

         {saveMessage && (
         <div className="alert alert-info mt-3 w-100">
         {saveMessage}
         </div>
          )}

          <button
            className={`btn ${
              showWishlist ? "btn-danger" : "btn-outline-danger"
            }`}
            onClick={() => setShowWishlist(!showWishlist)}
          >
            ❤️ Wishlist ({wishlist.length})
          </button>
        </div>

        {/* PRODUCT GRID */}
        <div className="row g-3">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => {
              const id = product.id ?? product._id;
              const liked = wishlist.includes(id);
              const oldPrice = Number(product.oldPrice || 0);
              const price = Number(product.price || 0);
              const discount =
                oldPrice > price && oldPrice > 0
                  ? Math.round(((oldPrice - price) / oldPrice) * 100)
                  : 0;

              return (
                <div
                  className="col-xl-3 col-lg-4 col-md-4 col-6"
                  key={id}
                >
                  <div className="card h-100 shop-card">
                    <div className="shop-card-image">
                      <img
                        src={
                          product.image ||
                          "https://placehold.co/500x500?text=ShopEase"
                        }
                        alt={product.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://placehold.co/500x500?text=ShopEase";
                        }}
                      />

                      {discount > 0 && (
                        <span className="shop-sale-badge">
                          {discount}% OFF
                        </span>
                      )}

                      <button
                        className={`shop-heart ${
                          liked ? "liked" : ""
                        }`}
                        onClick={() => toggleWishlist(id)}
                        aria-label="Toggle wishlist"
                      >
                        {liked ? "❤️" : "♡"}
                      </button>
                    </div>

                    <div className="card-body d-flex flex-column">
                      <small className="text-muted">
                        {product.category}
                      </small>

                      <h6 className="shop-card-title">
                        {product.name}
                      </h6>

                      <div className="shop-product-rating">
                        ⭐ {product.rating || "4.5"} / 5
                      </div>

                      <div className="shop-card-price">
                        <strong>
                          ₹{price.toLocaleString("en-IN")}
                        </strong>

                        {discount > 0 && (
                          <del>
                            ₹{oldPrice.toLocaleString("en-IN")}
                          </del>
                        )}
                      </div>

                      <button
                        className="btn btn-primary w-100 mt-auto"
                        onClick={() => addToCart(product)}
                      >
                        🛒 Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-12">
              <div className="product-no-result">
                <h1>🔍</h1>
                <h3>No Products Found</h3>
                <p>Try another search or category.</p>
                <button
                  className="btn btn-primary"
                  onClick={clearFilters}
                >
                  Show All Products
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="product-bottom-banner mt-5">
        <div className="container text-center">
          <h2>Happy Shopping With ShopEase!</h2>
          <p>Discover your favourites and enjoy your shopping.</p>
          <button
            className="btn btn-light btn-lg"
            onClick={clearFilters}
          >
            Explore All Categories
          </button>
        </div>
      </section>

    </div>
  );
}

export default Products;
