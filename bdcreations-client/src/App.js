import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Products from './pages/Products';
import ResinArt from './pages/ResinArt';
import MacrameArt from './pages/MacrameArt';

import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Gallery from './pages/Gallery';
import ArtGallery from "./components/ArtGallery";



import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/admin/AdminDashboard';
import AddProduct from './pages/admin/AddProduct';
import AdminProducts from './pages/admin/AdminProducts';
import EditProduct from './pages/admin/EditProduct';
import ProtectedRoute from './components/ProtectedRoute';
import AdminOrders from './pages/admin/AdminOrders';
import AdminUsers from './pages/admin/AdminUsers';
import AdminArtUpload from "./pages/admin/AdminArtUpload";
import AllArts from "./pages/admin/AllArts";
import EditArt from "./pages/admin/EditArt";

// Inside your Routes


function App() {
  return (
    <Router>
      <Navbar />
      <div className="min-h-screen ">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/checkout" element={<Checkout />} />

          <Route path="/resin-art" element={<ResinArt />} />
          <Route path="/macrame-art" element={<MacrameArt />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/art-gallery" element={<ArtGallery />} />


          <Route path="/admin-login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="add-product" element={<AddProduct />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="edit-product/:id" element={<EditProduct />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="art-upload" element={<AdminArtUpload />} />
            <Route path="all-arts" element={<AllArts />} />
            <Route path="art-edit/:id" element={<EditArt />} />


          </Route>
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;

