
const products = [
  {
    id: 1,
    name: "Premium Headphones",
    price: 2499,
    rating: "4.8",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi84UnMDdoIDnJd5n22zEitHRsRJYAOuDPebUSBrYicw&s"
  },
  {
    id: 2,
    name: "Classic Sneakers",
    price: 1999,
    rating: "4.6",
    image: "https://images.meesho.com/images/products/1005103565/bxboy_512.jpg"
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 3299,
    rating: "4.7",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb93O6oCA-UFAgCooNy3fmq3LYobpYaLVCkITjKQB-sw&s=10"
  },
  {
    id: 4,
    name: "Travel Backpack",
    price: 1499,
    rating: "4.5",
    image: "https://m.media-amazon.com/images/I/81wWE526b6L.jpg"
  }
];

function FeaturedProducts() {
  return (
    <section className="featured-section">
      <div className="section-heading">
        <div>
          <span className="section-label">OUR COLLECTION</span>
          <h2>Featured Products</h2>
        </div>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />

              <span className="product-rating">
                ★ {product.rating}
              </span>
            </div>

            <div className="product-info">
              <h3>{product.name}</h3>

              <p className="product-price">
                ₹{product.price.toLocaleString("en-IN")}
              </p>

              <button className="add-cart-button" type="button">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
