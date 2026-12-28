
import { useEffect, useState } from "react";

interface OrderItem {
  productName: string;
  quantity: number;
  unitPrice: number;
}

interface Order {
  orderId: number;
  createdAt: string;
  status: string;
  totalAmount: number;
  paymentMethod: string;
  items: OrderItem[];
}

function MyOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("https://shopease-backend-1ois.onrender.com/api/orders", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Unable to load your orders. Please log in again.");
        }
        return response.json();
      })
      .then((data: Order[]) => setOrders(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container" style={{ padding: "40px 0", minHeight: "400px" }}>
      <h1>My Orders</h1>
      <p>Your order history and details.</p>

      {loading && <p>Loading orders...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && orders.length === 0 && (
        <p>You haven't placed any orders yet.</p>
      )}

      {orders.map((order) => (
        <div
          key={order.orderId}
          style={{
            background: "#fff",
            border: "1px solid #e9e6f0",
            borderRadius: "12px",
            padding: "22px",
            marginTop: "20px",
          }}
        >
          <h3>Order #{order.orderId}</h3>
          <p>Status: <strong>{order.status}</strong></p>
          <p>
            Date: {order.createdAt
              ? new Date(order.createdAt).toLocaleString("en-IN")
              : "—"}
          </p>
          <p>Payment: {order.paymentMethod}</p>

          {order.items.map((item, index) => (
            <div key={index}>
              {item.productName} × {item.quantity} — ₹
              {(item.unitPrice * item.quantity).toLocaleString("en-IN")}
            </div>
          ))}

          <h3 style={{ color: "#5b3cc4" }}>
            Total: ₹{order.totalAmount.toLocaleString("en-IN")}
          </h3>
        </div>
      ))}
    </div>
  );
}

export default MyOrders;
