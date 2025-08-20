// src/layouts/AdminLayout.jsx
import { Link, Outlet } from 'react-router-dom';


const AdminLayout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-[#201315] text-white p-6 space-y-4">
        <h2 className="text-2xl font-bold mb-8">B&D Admin</h2>
        <nav className="flex flex-col space-y-2">
          <Link to="/admin/dashboard" className="hover:underline">Dashboard</Link>
          <Link to="/admin/add-product" className="hover:underline">Add Product</Link>
          <Link to="/admin/products" className="hover:underline">All Products</Link>
          <Link to="orders" className="hover:underline">All Orders</Link>
          <Link to="users" className="hover:underline">Users</Link>
          <Link to="/admin/art-upload" className="hover:underline">Upload Art </Link>
          <Link to="/admin/all-arts" className="hover:underline">All Arts</Link>

        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-[#f8f3eb] p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
