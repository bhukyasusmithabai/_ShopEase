import { Link, useLocation } from "react-router-dom";
import "./OrderSuccess.css";

interface OrderDetails {
  orderId: number | string;
  totalAmount: number | string;
  status: string;
  orderDate: string;
}

function OrderSuccess() {
  const location = useLocation();
  const order = location.state as OrderDetails | null;

  if (!order) {
    return (
      <div className="order-success-page">
        <div className="success-card">
          <h2>Order details unavailable</h2>
          <p>Please visit My Orders to check your order status.</p>
          <Link to="/my-orders" className="success-primary-button">
            View My Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="order-success-page">
      <div className="success-card">
        <div className="success-icon">
          <svg viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="24" />
            <path d="M14 27 L22 35 L39 17" />
          </svg>
        </div>

        <h1>Order Placed Successfully!</h1>
        <p className="success-thank-you">
          Thank you for shopping with ShopEase.
        </p>
        <p className="success-description">
          Your order has been received. We're getting it ready for delivery!
        </p>

        <div className="success-order-details">
          <div><span>Order ID</span><strong>#{order.orderId}</strong></div>
          <div>
            <span>Order Date</span>
            <strong>{new Date(order.orderDate).toLocaleDateString("en-IN")}</strong>
          </div>
          <div>
            <span>Total Amount</span>
            <strong>₹{Number(order.totalAmount).toLocaleString("en-IN")}</strong>
          </div>
          <div><span>Payment Method</span><strong>Cash on Delivery</strong></div>
          <div><span>Order Status</span><strong className="success-status">{order.status}</strong></div>
        </div>

        <div className="success-actions">
          <Link to="/my-orders" className="success-primary-button">
            View My Orders
          </Link>
          <Link to="/products" className="success-secondary-button">
            Continue Shopping
          </Link>
        </div>

        <p className="success-footer">Thank you for choosing ShopEase!</p>
      </div>
    </div>
  );
}

export default OrderSuccess;
