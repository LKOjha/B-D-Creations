import { useEffect, useState } from 'react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    productCount: 0,
    orderCount: 0,
    userCount: 0,
  });

  

  const fetchStats = async () => {
    try {
      const storedUser = localStorage.getItem("bd_user");
      const token = storedUser ? JSON.parse(storedUser).token : null;

      const res = await fetch("http://localhost:5000/api/admin/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (res.ok) {
        setStats({
          productCount: data.productCount || 0,
          orderCount: data.orderCount || 0,
          userCount: data.userCount || 0,
        });
      } else {
        console.error(data.message);
      }
    } catch (err) {
      console.error("Failed to fetch stats", err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const cards = [
    { label: "Total Products", value: stats.productCount },
    { label: "Total Orders", value: stats.orderCount },
    { label: "Total Users", value: stats.userCount },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[#201315]">Welcome, Admin 👋</h1>
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/admin-login";
          }}
          className="bg-[#e76d57] text-white px-4 py-2 rounded-md hover:bg-[#cf5c48]"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md border border-gray-200"
          >
            <h2 className="text-gray-500 text-sm">{card.label}</h2>
            <p className="text-3xl font-semibold text-black mt-1">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
