// src/components/FeaturedArt.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // if using routing

const FeaturedArt = () => {
    const [featuredArt, setFeaturedArt] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/arts")
            .then((res) => res.json())
            .then((data) => {
                const filtered = data.filter((art) => art.isFeatured);
                setFeaturedArt(filtered);
            })
            .catch((err) => console.error("Error fetching featured art:", err));
    }, []);

    return (
        <div className="px-6 py-10 bg-[#fbe1dc] text-white">
            {/* <div className="px-6 py-10 bg-[#fef6f0] text-[#201315]"> */}

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[#0f172a]">Featured Art</h2>
                <Link
                    to="/gallery"
                    className="border border-[#e76d57] text-[#e76d57] px-4 py-2 rounded-full hover:bg-[#e76d57] hover:text-white transition"
                >
                    View All Art →
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {featuredArt.map((art) => (
                    <div
                        key={art._id}
                        className="bg-white p-4 rounded-2xl shadow-md transform hover:scale-105 transition duration-300 rotate-[-1deg] hover:rotate-0"
                    >
                        {/* Image Section */}
                        <div className="bg-[#ffeceb] rounded-xl p-4 flex justify-center items-center h-52 overflow-hidden">
                            <img
                                src={`http://localhost:5000${art.image}`}
                                alt={art.name}
                                className="h-full w-auto object-contain"
                            />
                        </div>

                        {/* Text Section */}
                        <div className="mt-4 text-center space-y-1">
                            <h3 className="text-lg font-semibold text-[#201315]">{art.name}</h3>
                            <p className="text-sm text-[#56382d] italic">{art.designer}</p>
                            <p className="text-sm text-gray-700 line-clamp-2">{art.description}</p>
                        </div>

                        {/* Buttons */}
                        <div className="mt-4 flex flex-col gap-2">
                            <button className="bg-[#e76d57] text-white py-2 rounded hover:bg-[#d55a45] transition">
                                <Link
                                    to="/gallery"
                                    // className="border border-[#e76d57] text-[#e76d57] px-4 py-2 rounded-full hover:bg-[#e76d57] hover:text-white transition"
                                >
                                    View
                                </Link>
                            </button>
                            {/* Uncomment below if you want Add to Cart */}
                            {/* <button className="border border-[#e76d57] text-[#e76d57] py-2 rounded hover:bg-[#e76d57] hover:text-white transition">
                Add to Cart
              </button> */}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FeaturedArt;
