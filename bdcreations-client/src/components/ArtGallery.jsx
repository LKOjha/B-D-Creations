import React, { useEffect, useState } from "react";

const ArtGallery = () => {
  const [arts, setArts] = useState([]);

  useEffect(() => {
  fetch("http://localhost:5000/api/arts")
    .then((res) => res.json())
    .then((data) => {
      console.log("Fetched arts:", data); // ← Check this in console
      setArts(data);
    })
    .catch((err) => console.error("Failed to fetch arts:", err));
}, []);


  return (
    <div className="p-6 bg-[#f8f3eb] min-h-screen">
  <h1 className="text-3xl font-bold text-center mb-6 text-[#201315]">
    Our Art Gallery 🎨
  </h1>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {arts.map((art) => (
      <div
        key={art._id}
        className="bg-[#ffffff] p-4 rounded-2xl shadow-md transform hover:scale-105 transition duration-300 rotate-[-1deg] hover:rotate-0"
      >
        {/* Image container with white background */}
        <div className="bg-[#ffeceb] rounded-xl p-4 flex justify-center items-center h-64 overflow-hidden">
          <img
            src={`http://localhost:5000${art.image}`}
            alt={art.title}
            className="h-full w-auto object-contain"
          />
        </div>

        {/* Text content */}
        <div className="mt-4 text-center space-y-1">
          <h2 className="text-xl font-semibold text-[#e76d57]">{art.name}</h2>
          <p className="text-sm text-[#201315] italic">{art.designer}</p>
          <p className="text-sm text-gray-700 line-clamp-2">{art.description}</p>
          
        </div>
      </div>
    ))}
  </div>
</div>

  );
};

export default ArtGallery;
