import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";


function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products/featured")
      .then(res => setProducts(res.data))

      .catch((err) => {
        console.error("Error fetching products:", err);
      });
  }, []);

  return (
    <section className="relative py-16 px-6 md:px-12 bg-[#101928] overflow-hidden">
      {/* 🎨 Background Glow / Blur Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-80 h-80 bg-[#e76d57] opacity-10 rounded-full blur-3xl transform -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#f8f3eb] opacity-5 rounded-full blur-3xl" />
      </div>

      {/* Header Section */}
      <div className="flex justify-between items-center mb-10 flex-wrap gap-3">
        <h2 className="text-3xl font-bold text-white">Featured Products</h2>
        <Link
          to="/products"
          className="inline-block px-5 py-1.5 text-sm font-medium text-[#e76d57] border border-[#e76d57] rounded-full hover:bg-[#e76d57] hover:text-white transition"
        >
          View All Products →
        </Link>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 justify-items-center">

         {/* <div className="justify-items-center grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3"> */}
      
        {products.map((product) => (
          <div
            key={product._id}
           className="w-64 bg-white rounded-xl shadow border border-gray-200 hover:shadow-xl transform transition-all duration-300 hover:scale-105 overflow-hidden flex flex-col items-center"
          >
            {/* Image */}
            <div className="bg-[#f9f9f9] h-48 w-full flex items-center justify-center">
              <img
                src={`http://localhost:5000${product.image}`}
                alt={product.name}
                className="max-h-40 object-contain"
              />
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col items-center text-center flex-grow">
              <h3 className="text-lg font-semibold text-[#201315]">{product.name}</h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-1">{product.description}</p>
              <p className="text-[#e76d57] font-bold text-lg">₹{product.price}</p>
            </div>

            {/* Buttons */}
            <div className="w-full">
              <button
                onClick={() => addToCart(product)}
                className="w-full bg-[#e76d57] text-white py-2 text-sm font-medium hover:bg-[#d45540] transition"
              >
                Add to Cart
              </button>
              <Link
                to={`/products/${product._id}`}
                className="w-full block text-center border-t border-[#e76d57] text-[#e76d57] py-2 text-sm font-medium hover:bg-[#e76d57] hover:text-white transition"
              >
                View
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
