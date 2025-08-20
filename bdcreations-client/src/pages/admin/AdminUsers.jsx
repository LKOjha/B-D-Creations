import { useEffect, useState } from "react";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" | "error"
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const showMessage = (msg, type = "success", timeout = 3000) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, timeout);
  };

  const fetchUsers = async () => {
    const storedUser = localStorage.getItem("bd_user");
    const token = storedUser ? JSON.parse(storedUser).token : null;

    try {
      const res = await fetch("http://localhost:5000/api/admin/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (res.ok) {
        setUsers(data);
      } else {
        showMessage(data.message, "error");
      }
    } catch (err) {
      console.error("Error fetching users:", err);
      showMessage("Failed to fetch users", "error");
    }
  };

  const handleDelete = async (userId) => {
    const token = JSON.parse(localStorage.getItem("bd_user"))?.token;

    try {
      const res = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        
        showMessage("✅ User deleted");
        fetchUsers(); // Refresh user list
      } else {
        showMessage(data.message, "error");
      }
    } catch (err) {
      console.error(err);
      showMessage("Server error", "error");
    } finally {
      setConfirmDeleteId(null);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSearchChange = (e) => setSearchQuery(e.target.value.toLowerCase());

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery) ||
      u.email.toLowerCase().includes(searchQuery) ||
      u.role.toLowerCase().includes(searchQuery)
  );


  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">👥 All Users</h2>

      {message && (
        <div
          className={`mb-4 p-3 rounded ${
            messageType === "success"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-700"
          }`}
        >
          {message}
        </div>
      )}

      <input
        type="text"
        placeholder="Search by name, email or role..."
        value={searchQuery}
        onChange={handleSearchChange}
        className="mb-4 w-full border px-4 py-2 rounded shadow-sm"
      />

      {filteredUsers.length === 0 ? (
        <p>No matching users found.</p>
      ) : (
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border">#</th>
              <th className="py-2 px-4 border">Name</th>
              <th className="py-2 px-4 border">Email</th>
              <th className="py-2 px-4 border">Role</th>
              <th className="py-2 px-4 border">Joined</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u, i) => (
              <tr key={u._id} className="border-t hover:bg-gray-50">
                <td className="py-2 px-4 border">{i + 1}</td>
                <td className="py-2 px-4 border">{u.name}</td>
                <td className="py-2 px-4 border">{u.email}</td>
                <td className="py-2 px-4 border capitalize">{u.role}</td>
                <td className="py-2 px-4 border">
                  {new Date(u.createdAt).toLocaleDateString()}
                </td>
                <td className="py-2 px-4 border text-center">
                  
                    <button
                      onClick={() => {
                        setConfirmDeleteId(u._id);
                        // setTimeout(() => setConfirmDeleteId(null), 10000);
                    }}
                    className="text-red-600 hover:underline text-sm"
                    >
                      Delete
                    </button>
                  
                </td>
              </tr>
            ))}
          </tbody>
        </table>
    )}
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
};

export default AdminUsers;
