import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AllArts() {
  const [arts, setArts] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const fetchArts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/arts");
      const data = await res.json();
      setArts(data);
    } catch (err) {
      console.error("Fetch failed", err);
      setError("❌ Failed to load artworks.");
    }
  };

  useEffect(() => {
    fetchArts();
  }, []);

  const handleDelete = async (id) => {
    const storedUser = localStorage.getItem("bd_user");
    const token = storedUser ? JSON.parse(storedUser).token : null;

    try {
      const res = await fetch(`http://localhost:5000/api/arts/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setConfirmDeleteId(null);
        setMessage("✅ Art deleted successfully.");
        fetchArts(); // refresh
      } else {
        console.error("❌ Delete failed:", data.message);
        setError("❌ Failed to delete artwork.");
      }
    } catch (err) {
      console.error("Delete error", err);
      setError("❌ Error deleting artwork.");
    }
  };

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
      <h2 className="text-3xl font-bold mb-6">All Artworks 🖼️</h2>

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
            <th className="border p-2">Image</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {arts.map((art) => (
            <tr key={art._id}>
              <td className="border p-2 text-center">
                <img
                  src={`http://localhost:5000${art.image}`}
                  alt={art.name}
                  className="w-16 h-16 object-cover rounded mx-auto"
                />
              </td>
              <td className="border p-2">{art.name}</td>
              <td className="border p-2 max-w-[200px] truncate">{art.description}</td>
              <td className="border p-2 flex gap-2">
                {/* Placeholder for edit */}
                <button className="bg-yellow-500 text-white px-3 py-1 rounded">
                <Link to={`/admin/art-edit/${art._id}`} className="text-blue-500 underline">Edit</Link>
                </button>
                <button
                  onClick={() => setConfirmDeleteId(art._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Confirm Delete Modal */}
      {confirmDeleteId && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Are you sure?</h3>
            <p className="mb-6 text-gray-600">
              Do you really want to delete this art? This action cannot be undone.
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

export default AllArts;
