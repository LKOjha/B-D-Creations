// src/pages/admin/AdminLogin.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data?.user?.role === "admin") {
        // ✅ Save both: login flag and token
        localStorage.setItem("isAdminLoggedIn", "true");
        localStorage.setItem("bd_user", JSON.stringify({ token: data.token }));

        navigate("/admin/dashboard");
      } else {
        setError(data.message || "Not authorized as admin");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3f4f6] px-4 py-12">
      <form
        onSubmit={handleLogin}
        className="bg-white shadow-2xl rounded-xl p-10 w-full max-w-md border"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-[#201315]">
          Admin Login
        </h2>

        {error && (
          <p className="text-red-600 mb-4 text-center text-sm font-medium">{error}</p>
        )}

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-3 border border-gray-300 rounded-md"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 p-3 border border-gray-300 rounded-md"
          required
        />
        <button
          type="submit"
          className="w-full bg-[#d46871] text-white p-3 rounded-md hover:bg-[#cf5c48]"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
