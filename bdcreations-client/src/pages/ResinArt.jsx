import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import axios from "axios";
import { Link } from "react-router-dom";

function ResinArt() {
    const [successMsg, setSuccessMsg] = useState("");
    const { addToCart } = useContext(CartContext);
    const [products, setProducts] = useState([]);
    const [subcategory, setSubcategory] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchFilteredProducts();
    }, [subcategory, search]);

    const fetchFilteredProducts = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/products", {
                params: {
                    category: "resin",
                    subcategory: subcategory || undefined,
                    search: search || undefined,
                },
            });
            setProducts(res.data);
        } catch (err) {
            console.error("Failed to fetch filtered products", err);
        }
    };

    const handleAddToCart = (prod) => {
        addToCart(prod);
        setSuccessMsg(`${prod.name} added to cart ✅`);
        setTimeout(() => setSuccessMsg(""), 2000);
    };


    return (
        <div className="p-6">
            {/* Header with title on left and filters on right */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">

                {/* Heading Section */}
                <div className="text-left">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#201315] tracking-wide">
                        Resin Art Collection
                    </h2>
                    <div className="w-20 h-[3px] bg-[#e76d57] my-2 rounded-full" />
                    <p className="text-sm text-gray-500 max-w-md">
                        Explore our handcrafted resin masterpieces — from elegant keychains to beautiful decor pieces.
                    </p>
                </div>

                {/* Search + Filter Controls */}
                <div className="flex flex-wrap justify-end items-center gap-3">
                    <input
                        type="text"
                        className="w-full sm:w-64 border p-2  rounded"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        className=" w-full sm:w-48 border border-[#5e5c5c] bg-white text-[#272525] font-medium p-2 rounded-md w-30 shadow-sm   hover:border-[#0b0b0b] transition duration-200"
                        name="subcategory"
                        value={subcategory}
                        onChange={(e) => setSubcategory(e.target.value)}
                    >

                        <option value="">All Subcategories</option>
                        <option value="keychain">🔑 Keychain</option>
                        <option value="rakhi">🧿 Rakhi</option>
                        <option value="home-decor">🏠 Home Decor</option>
                        <option value="fancy">✨ Fancy Item</option>

                    </select>

                </div>

            </div>


            {successMsg && (
                <div className="bg-green-100 text-green-700 border border-green-300 px-4 py-2 rounded mb-4">
                    {successMsg}
                </div>
            )}
          
            <div className="justify-items-center grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">

                {products.map((prod) => (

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
                            <Link
                                to={`/products/${prod._id}`}
                                className="w-full block text-center border-t border-[#e76d57] text-[#e76d57] py-2 text-sm font-medium hover:bg-[#e76d57] hover:text-white transition"
                            >
                                View
                            </Link>

                        </div>
                    </div>

                ))}
            </div>
        </div>

    );
}

export default ResinArt;
