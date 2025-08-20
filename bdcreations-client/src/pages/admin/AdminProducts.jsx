import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products/all");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Fetch failed", err);
      setError("❌ Failed to load products.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
  const storedUser = localStorage.getItem("bd_user");
  const token = storedUser ? JSON.parse(storedUser).token : null;

  try {
    const res = await fetch(`http://localhost:5000/api/admin/delete-product/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (res.ok) {
      setConfirmDeleteId(null); // ✅ close the modal
      fetchProducts(); // refresh list
    } else {
      console.error("❌ Delete failed:", data.message);
    }
  } catch (err) {
    console.error("Delete error", err);
  }
};


  // Auto-clear messages after 3 seconds
  useEffect(() => {
    if (message || error) {
      const timer = setTimeout(() => {
        setMessage("");
        setError("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message, error]);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Admin Product Console 🛠️</h2>

      {message && (
        <p className="text-green-600 bg-green-100 border border-green-300 px-4 py-2 rounded mb-4">
          {message}
        </p>
      )}
      {error && (
        <p className="text-red-600 bg-red-100 border border-red-300 px-4 py-2 rounded mb-4">
          {error}
        </p>
      )}

      <table className="w-full table-auto border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Stock</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((prod) => (
            <tr key={prod._id}>
              <td className="border p-2">{prod.name}</td>
              <td className="border p-2">₹{prod.price}</td>
              <td className="border p-2">{prod.stock}</td>
              <td className="border p-2 flex gap-2">
                <Link
                  to={`/admin/edit-product/${prod._id}`}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </Link>

                <button
                  onClick={() => setConfirmDeleteId(prod._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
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
              Do you really want to delete this product? This action cannot be undone.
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
  );
}

export default AdminProducts;
