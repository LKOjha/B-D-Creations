import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [successMsg, setSuccessMsg] = useState("");
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch("http://localhost:5000/api/products/all")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const handleAddToCart = (prod) => {
    addToCart(prod);
    setSuccessMsg(`${prod.name} added to cart ✅`);
    setTimeout(() => setSuccessMsg(""), 2000);
  };

  const resinProducts = products
    .filter((p) => p.category === "resin")
    .slice(0, 6);

  const macrameProducts = products
    .filter((p) => p.category === "macrame")
    .slice(0, 6);

  const renderProductSection = (title, items, viewAllLink) => (

    <div className="mb-10">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <Link
          to={viewAllLink}
          className="inline-block px-4 py-1 text-sm font-medium text-[#e76d57] border border-[#e76d57] rounded-full hover:bg-[#e76d57] hover:text-white transition-colors duration-200"
        >
          View All
        </Link>

      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 justify-items-center">

        {items.map((prod) => (
          <div
            key={prod._id}
            className="w-64 bg-white rounded-xl shadow border border-gray-200 hover:shadow-xl transform transition-all duration-300 hover:scale-105 overflow-hidden flex flex-col items-center"

          >
            {/* Image Section */}
            <div className="bg-[#f8f8f8] h-48 w-full flex items-center justify-center">
              <img
                src={`http://localhost:5000${prod.image}`}
                alt={prod.name}
                className="max-h-40 object-contain"
              />
            </div>

            {/* Text Content */}
            <div className="p-4 flex flex-col items-center text-center flex-grow">
              <h3 className="text-lg font-semibold text-[#201315]">{prod.name}</h3>
              <p className="text-sm text-gray-500 mb-1">{prod.description}</p>
              <p className="text-[#e76d57] font-bold text-lg">₹{prod.price}</p>
            </div>

            {/* Button Section */}
            <div className="w-full">
              <button
                onClick={() => handleAddToCart(prod)}
                className="w-full bg-[#e76d57] text-white py-2 text-sm font-medium hover:bg-[#d45540] transition-colors"
              >
                Add to Cart
              </button>

              <button
                className="w-full border-t border-[#e76d57] text-[#e76d57] py-2 text-sm font-medium hover:bg-[#e76d57] hover:text-white transition-colors"
              >
                View
              </button>
            </div>
          </div>



        ))}
      </div>
    </div>
  );

  return (

    <div className="p-6">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-[#201315] tracking-wide">
          Our Featured Creations
        </h2>
        <div className="w-24 h-[3px] bg-[#e76d57] mx-auto my-2 rounded-full" />
        <p className="text-sm text-gray-500 max-w-md mx-auto">
          Discover a curated mix of Resin and Macrame art — handcrafted with love and detail.
        </p>
      </div>

      {successMsg && (
        <div className="bg-green-100 text-green-700 border border-green-300 px-4 py-2 rounded mb-4">
          {successMsg}
        </div>
      )}

      {/* Resin Art Section */}
      {renderProductSection("Resin Art", resinProducts, "/resin-art")}

      {/* Macrame Art Section */}
      {renderProductSection("Macrame Art", macrameProducts, "/macrame-art")}
    </div>
  );
}

export default Products;
