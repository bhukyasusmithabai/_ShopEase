
import { useEffect, useState } from "react";
import "./Admin.css";

const API = "https://shopease-backend-1ois.onrender.com";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  stockQuantity: number;
};

type Customer = {
  id: number;
  name: string;
  email: string;
  role: string;
  verified: boolean;
};

type Order = {
  orderId: number;
  customerName: string;
  customerEmail: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: string;
  status: string;
  totalAmount: number;
  createdAt: string;
  items: {
    productName: string;
    quantity: number;
    unitPrice: number;
  }[];
};

function Admin() {
  const [section, setSection] = useState("dashboard");
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");
  const [loadingSections, setLoadingSections] = useState({
    products: false,
    customers: false,
    orders: false,
  });

  const emptyProduct: Product = {
    id: 0,
    name: "",
    description: "",
    price: 0,
    category: "",
    imageUrl: "",
    stockQuantity: 0,
  };

  const [form, setForm] = useState<Product>(emptyProduct);
  const [editing, setEditing] = useState(false);

  const token = localStorage.getItem("token");

  async function api(path: string, options: RequestInit = {}) {
    if (!token) {
      throw new Error("Please login again.");
    }

    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message || `Request failed: ${response.status}`);
    }

    if (response.status === 204) return null;

    const text = await response.text();
    return text ? JSON.parse(text) : null;
  }

  // Each section loads independently.
  async function loadProducts() {
    setLoadingSections((previous) => ({
      ...previous,
      products: true,
    }));

    try {
      const data = await api("/api/products");
      setProducts(data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load products"
      );
    } finally {
      setLoadingSections((previous) => ({
        ...previous,
        products: false,
      }));
    }
  }

  async function loadCustomers() {
    setLoadingSections((previous) => ({
      ...previous,
      customers: true,
    }));

    try {
      const data = await api("/api/admin/users");
      setCustomers(data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load customers"
      );
    } finally {
      setLoadingSections((previous) => ({
        ...previous,
        customers: false,
      }));
    }
  }

  async function loadOrders() {
    setLoadingSections((previous) => ({
      ...previous,
      orders: true,
    }));

    try {
      const data = await api("/api/admin/orders");
      setOrders(data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load orders"
      );
    } finally {
      setLoadingSections((previous) => ({
        ...previous,
        orders: false,
      }));
    }
  }

  function loadData() {
    setError("");

    // Do not wait for one section before starting another.
    void loadProducts();
    void loadCustomers();
    void loadOrders();
  }

  useEffect(() => {
    loadData();
  }, []);

  function editProduct(product: Product) {
    setForm(product);
    setEditing(true);
    setSection("products");
    window.scrollTo(0, 0);
  }

  async function saveProduct(e: React.FormEvent) {
    e.preventDefault();

    try {
      await api(
        editing ? `/api/products/${form.id}` : "/api/products",
        {
          method: editing ? "PUT" : "POST",
          body: JSON.stringify({
            name: form.name,
            description: form.description,
            price: form.price,
            category: form.category,
            imageUrl: form.imageUrl,
            stockQuantity: form.stockQuantity,
          }),
        }
      );

      alert(editing ? "Product updated!" : "Product added!");

      setForm(emptyProduct);
      setEditing(false);

      // Refresh only products.
      void loadProducts();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Unable to save product");
    }
  }

  async function deleteProduct(id: number) {
    if (!window.confirm("Delete this product?")) return;

    try {
      await api(`/api/products/${id}`, {
        method: "DELETE",
      });

      setProducts((previous) =>
        previous.filter((product) => product.id !== id)
      );

      alert("Product deleted successfully!");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Unable to delete product");
    }
  }

  async function updateStatus(id: number, status: string) {
    try {
      await api(`/api/admin/orders/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });

      setOrders((previous) =>
        previous.map((order) =>
          order.orderId === id ? { ...order, status } : order
        )
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Unable to update order");
    }
  }

  function cancelEdit() {
    setForm(emptyProduct);
    setEditing(false);
  }

  return (
    <div className="admin-page">
      <aside className="admin-sidebar">
        <h2>ShopEase</h2>
        <p className="admin-label">ADMIN PANEL</p>

        {[
          ["dashboard", "Dashboard"],
          ["products", "Manage Products"],
          ["customers", "Customers"],
          ["orders", "Orders"],
        ].map(([key, label]) => (
          <button
            key={key}
            className={section === key ? "active" : ""}
            onClick={() => setSection(key)}
          >
            {label}
          </button>
        ))}
      </aside>

      <main className="admin-content">
        <div className="admin-topbar">
          <div>
            <h1>
              {section === "dashboard"
                ? "Dashboard"
                : section === "products"
                ? "Manage Products"
                : section === "customers"
                ? "Customers"
                : "Orders"}
            </h1>
            <p>Welcome to your ShopEase administration panel.</p>
          </div>

          <button className="refresh-btn" onClick={loadData}>
            Refresh
          </button>
        </div>

        {error && <div className="admin-error">{error}</div>}

        {section === "dashboard" && (
          <>
            <div className="admin-stats">
              <div>
                <span>Total Products</span>
                <strong>{products.length}</strong>
              </div>

              <div>
                <span>Total Customers</span>
                <strong>{customers.length}</strong>
              </div>

              <div>
                <span>Total Orders</span>
                <strong>{orders.length}</strong>
              </div>

              <div>
                <span>Pending Orders</span>
                <strong>
                  {orders.filter((o) => o.status === "PENDING").length}
                </strong>
              </div>
            </div>

            <section className="admin-panel">
              <h2>Recent Orders</h2>

              {orders.slice(0, 5).map((order) => (
                <div className="recent-order" key={order.orderId}>
                  <div>
                    <strong>Order #{order.orderId}</strong>
                    <p>
                      {order.customerName} · {order.customerEmail}
                    </p>
                  </div>

                  <strong>
                    ₹{Number(order.totalAmount).toFixed(2)}
                  </strong>

                  <span className="order-status">{order.status}</span>
                </div>
              ))}

              {orders.length === 0 && (
                <p>
                  {loadingSections.orders
                    ? "Loading orders..."
                    : "No orders yet."}
                </p>
              )}
            </section>
          </>
        )}

        {section === "products" && (
          <>
            <section className="admin-panel">
              <h2>{editing ? "Edit Product" : "Add New Product"}</h2>

              <form className="product-form" onSubmit={saveProduct}>
                <input
                  placeholder="Product name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  required
                />

                <input
                  placeholder="Category"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  required
                />

                <input
                  type="number"
                  placeholder="Price"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: Number(e.target.value) })
                  }
                  required
                />

                <input
                  type="number"
                  placeholder="Stock quantity"
                  min="0"
                  value={form.stockQuantity}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      stockQuantity: Number(e.target.value),
                    })
                  }
                  required
                />

                <input
                  placeholder="Image URL"
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm({ ...form, imageUrl: e.target.value })
                  }
                />

                <textarea
                  placeholder="Product description"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />

                <div className="form-actions">
                  <button type="submit" className="primary-btn">
                    {editing ? "Update Product" : "Add Product"}
                  </button>

                  {editing && (
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="secondary-btn"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </section>

            <section className="admin-panel">
              <h2>All Products ({products.length})</h2>

              {loadingSections.products && products.length === 0 ? (
                <p>Loading products...</p>
              ) : (
                <div className="admin-table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {products.map((p) => (
                        <tr key={p.id}>
                          <td>{p.name}</td>
                          <td>{p.category}</td>
                          <td>₹{Number(p.price).toFixed(2)}</td>
                          <td>{p.stockQuantity}</td>
                          <td>
                            <button
                              className="edit-btn"
                              onClick={() => editProduct(p)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => deleteProduct(p.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {products.length === 0 && (
                    <p>No products found.</p>
                  )}
                </div>
              )}
            </section>
          </>
        )}

        {section === "customers" && (
          <section className="admin-panel">
            <h2>Registered Customers ({customers.length})</h2>

            {loadingSections.customers && customers.length === 0 ? (
              <p>Loading customers...</p>
            ) : (
              <div className="admin-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Verified</th>
                    </tr>
                  </thead>

                  <tbody>
                    {customers.map((customer) => (
                      <tr key={customer.id}>
                        <td>{customer.id}</td>
                        <td>{customer.name}</td>
                        <td>{customer.email}</td>
                        <td>{customer.verified ? "Yes" : "No"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {customers.length === 0 && (
                  <p>No customers found.</p>
                )}
              </div>
            )}
          </section>
        )}

        {section === "orders" && (
          <section className="admin-panel">
            <h2>All Orders ({orders.length})</h2>

            {loadingSections.orders && orders.length === 0 ? (
              <p>Loading orders...</p>
            ) : (
              <>
                {orders.map((order) => (
                  <div className="admin-order-card" key={order.orderId}>
                    <div className="order-heading">
                      <div>
                        <h3>Order #{order.orderId}</h3>
                        <p>
                          {order.customerName} · {order.customerEmail}
                        </p>
                        <p>{order.phone}</p>
                      </div>

                      <strong>
                        ₹{Number(order.totalAmount).toFixed(2)}
                      </strong>
                    </div>

                    <p>
                      {order.address}, {order.city}, {order.state} -{" "}
                      {order.pincode}
                    </p>

                    <p>Payment: {order.paymentMethod}</p>

                    <ul>
                      {order.items?.map((item, index) => (
                        <li key={index}>
                          {item.productName} × {item.quantity} — ₹
                          {Number(item.unitPrice).toFixed(2)}
                        </li>
                      ))}
                    </ul>

                    <label>Order status</label>

                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order.orderId, e.target.value)
                      }
                    >
                      {[
                        "PENDING",
                        "PROCESSING",
                        "SHIPPED",
                        "DELIVERED",
                        "CANCELLED",
                      ].map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}

                {orders.length === 0 && <p>No orders found.</p>}
              </>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default Admin;