import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

function Header() {
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState("");

  useEffect(() => {
    const updateAuth = () => {
      const savedToken = localStorage.getItem("token");
      setToken(savedToken);

      if (savedToken) {
        try {
          const payload = JSON.parse(atob(
            savedToken.split(".")[1]
              .replace(/-/g, "+")
              .replace(/_/g, "/")
          ));
          setRole(payload.role || "");
        } catch {
          setRole("");
        }
      } else {
        setRole("");
      }
    };

    updateAuth();
    window.addEventListener("authChanged", updateAuth);

    return () => window.removeEventListener("authChanged", updateAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setRole("");
    window.dispatchEvent(new Event("authChanged"));
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="container header-content">
        <Link to={token ? (role === "ADMIN" ? "/admin" : "/") : "/login"} className="logo">
          Shop<span>Ease</span>
        </Link>

        {token && role === "CUSTOMER" && (
          <>
            <nav className="navigation">
              <Link to="/">Home</Link>
              <Link to="/products">Products</Link>
              <Link to="/my-orders">My Orders</Link>
            </nav>

            <div className="header-actions">
              <input
                type="text"
                placeholder="Search products..."
                className="search-input"
                aria-label="Search products"
              />

              <Link to="/wishlist" className="header-link">Wishlist</Link>

              <Link to="/cart" className="header-link cart-link">
                Cart
                {cartCount > 0 && (
                  <span className="cart-count">{cartCount}</span>
                )}
              </Link>

              <button onClick={handleLogout} className="login-button">
                Logout
              </button>
            </div>
          </>
        )}

        {token && role === "ADMIN" && (
          <div className="header-actions">
            <Link to="/admin" className="header-link">Admin Dashboard</Link>
            <button onClick={handleLogout} className="login-button">
              Logout
            </button>
          </div>
        )}

        {!token && (
          <div className="header-actions">
            <Link to="/login" className="login-button">Login</Link>
            <Link to="/register" className="header-link">Register</Link>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
