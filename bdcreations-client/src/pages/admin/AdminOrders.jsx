import { useEffect, useState } from "react";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" | "error"
  const [confirmDeleteId, setConfirmDeleteId] = useState(null); // for custom delete confirmation

  const showMessage = (msg, type = "success", duration = 3000) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, duration);
  };

  const fetchOrders = async () => {
    try {
      const storedUser = localStorage.getItem("bd_user");
      const token = storedUser ? JSON.parse(storedUser).token : null;

      const res = await fetch("http://localhost:5000/api/admin/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (res.ok) {
        setOrders(data);
      } else {
        showMessage(data.message, "error");
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
      showMessage("Failed to fetch orders", "error");
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    const storedUser = localStorage.getItem("bd_user");
    const token = storedUser ? JSON.parse(storedUser).token : null;

    try {
      const res = await fetch(`http://localhost:5000/api/admin/orders/${orderId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();
      if (res.ok) {
        showMessage("✅ Status updated");
        fetchOrders();
      } else {
        showMessage(data.message, "error");
      }
    } catch (err) {
      console.error("Error updating status:", err);
      showMessage("Something went wrong.", "error");
    }
  };

  const handleDelete = async (orderId) => {
    const storedUser = localStorage.getItem("bd_user");
    const token = storedUser ? JSON.parse(storedUser).token : null;

    try {
      const res = await fetch(`http://localhost:5000/api/admin/orders/${orderId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setConfirmDeleteId(null);
        fetchOrders();
      } else {
        showMessage(data.message, "error");
      }
    } catch (err) {
      console.error("Delete error:", err);
      showMessage("Something went wrong while deleting.", "error");
    }
  };
  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">🧾 All Orders</h2>

      {message && (
        <div
          className={`mb-4 p-3 rounded ${messageType === "success"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-700"
            }`}
        >
          {message}
        </div>
      )}

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="py-2 px-4 border">S.No</th>
                <th className="py-2 px-4 border">User</th>
                <th className="py-2 px-4 border">Total</th>
                <th className="py-2 px-4 border">Status</th>
                <th className="py-2 px-4 border">Products</th>
                <th className="py-2 px-4 border">Date</th>
                <th className="py-2 px-4 border">Address</th>
                <th className="py-2 px-4 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={order._id} className="border-t hover:bg-gray-50">
                  <td className="py-2 px-4 border">{index + 1}</td>
                  <td className="py-2 px-4 border">{order.user?.name || "N/A"}</td>
                  <td className="py-2 px-4 border">₹{order.total}</td>
                  <td className="py-2 px-4 border">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      className="border p-1 rounded text-sm"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>
                  <td className="py-2 border">
                    <ul className="list-disc pl-5">
                      {order.products.map((p, idx) => (
                        <li key={idx}>
                          {p.name} x {p.quantity || 1}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="py-2 px-4 border">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-2 px-4 border">{order.address}</td>
                  <td className="py-2 px-4 border">
                    <button
                      onClick={() => {
                        setConfirmDeleteId(order._id);
                        // setTimeout(() => setConfirmDeleteId(null), 10000); // auto close
                      }}
                      className="text-red-600 hover:underline text-sm"
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {confirmDeleteId && (
            <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
              <div className="bg-white p-6 rounded shadow-lg w-96">
                <h3 className="text-lg font-semibold mb-4">Are you sure?</h3>
                <p className="mb-6 text-gray-600">
                  Do you really want to delete this User? This action cannot be undone.
                </p>
                <div className="flex justify-end gap-4">
                  <button
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-4 py-2 bg-gray-300 text-black rounded"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleDelete(confirmDeleteId)}
                    className="px-4 py-2 bg-red-600 text-white rounded"
                  >
                    Confirm Delete
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
