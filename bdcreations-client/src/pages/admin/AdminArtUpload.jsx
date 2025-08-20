// src/pages/admin/AdminArtUpload.jsx
import React, { useState } from "react";
import axios from "axios";

const AdminArtUpload = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    isFeatured: false,
  });
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return setMessage("Please select an image");

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("isFeatured", formData.isFeatured);
    data.append("image", image);

    try {
      const res = await axios.post("http://localhost:5000/api/arts/upload", data);
      
      if (res.status === 201) {
        setMessage("Art uploaded successfully!");
        setFormData({ name: "", description: "", isFeatured: false });
        setImage(null);
      }
    } catch (err) {
      setMessage("Error uploading art.");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Upload New Art</h2>
      {message && <p className="text-center text-sm text-red-600">{message}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          name="name"
          placeholder="Art Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <textarea
          name="description"
          placeholder="Description (optional)"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="border p-2 rounded"
          required
        />
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isFeatured"
            checked={formData.isFeatured}
            onChange={handleChange}
          />
          <span>Feature on Homepage?</span>
        </label>
        <button
          type="submit"
          className="bg-black text-white py-2 px-4 rounded hover:bg-gray-800 transition"
        >
          Upload Art
        </button>
      </form>
    </div>
  );
};

export default AdminArtUpload;
