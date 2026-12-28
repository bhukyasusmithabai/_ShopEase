import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalPrice = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (cart.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const formData = new FormData(event.currentTarget);

    const orderData = {
      customerName: String(formData.get("fullName")),
      customerEmail: String(formData.get("email")),
      phone: String(formData.get("phone")),
      address: String(formData.get("address")),
      city: String(formData.get("city")),
      state: String(formData.get("state")),
      pincode: String(formData.get("pincode")),
      paymentMethod,
      items: cart.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      })),
    };

    try {
      setIsSubmitting(true);
      setMessage("");

      const response = await fetch("https://shopease-backend-1ois.onrender.com/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Order placement failed");
      }

      // Clear cart only after successful order creation
      clearCart();

      // Navigate to the order confirmation page
      navigate("/order-success", {
        state: {
          orderId: result.orderId,
          totalAmount: result.totalAmount,
          status: result.status,
          orderDate: new Date().toISOString(),
        },
      });
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty!</h2>
        <p>Add some products before proceeding to checkout.</p>
        <Link to="/products" className="continue-shopping">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <p className="checkout-subtitle">
        Complete your details to place your order.
      </p>

      <div className="checkout-container">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <section className="checkout-section">
            <h2>Customer Information</h2>

            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Enter your full name"
              required
            />

            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              placeholder="Enter your phone number"
              required
            />
          </section>

          <section className="checkout-section">
            <h2>Delivery Address</h2>

            <label htmlFor="address">Street Address</label>
            <textarea
              id="address"
              name="address"
              placeholder="House number, street, area"
              rows={3}
              required
            />

            <div className="checkout-row">
              <div>
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  placeholder="City"
                  required
                />
              </div>

              <div>
                <label htmlFor="state">State</label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  placeholder="State"
                  required
                />
              </div>
            </div>

            <label htmlFor="pincode">PIN Code</label>
            <input
              type="text"
              id="pincode"
              name="pincode"
              pattern="[0-9]{6}"
              title="Enter a 6-digit PIN code"
              placeholder="6-digit PIN code"
              required
            />
          </section>

          <section className="checkout-section">
            <h2>Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={(event) => setPaymentMethod(event.target.value)}
              />
              Cash on Delivery
            </label>
          </section>

          <button
            type="submit"
            className="place-order-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Placing Order..." : "Place Order"}
          </button>

          {message && <p className="checkout-message">{message}</p>}
        </form>

        <div className="order-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="summary-item" key={item.product.id}>
              <div>
                <h4>{item.product.name}</h4>
                <p>Quantity: {item.quantity}</p>
              </div>

              <span>
                ₹{(
                  item.product.price * item.quantity
                ).toLocaleString("en-IN")}
              </span>
            </div>
          ))}

          <div className="summary-total">
            <span>Total Amount</span>
            <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
          </div>

          <Link to="/cart" className="edit-cart-link">
            Edit Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
