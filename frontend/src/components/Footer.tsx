
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">

        <div className="footer-brand">
          <h2>Shop<span>Ease</span></h2>
          <p>
            Discover quality products and enjoy
            a better shopping experience.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/about">About Us</a>
        </div>

        <div className="footer-column">
          <h3>Customer Support</h3>
          <a href="/contact">Contact Us</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms & Conditions</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopEase. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
