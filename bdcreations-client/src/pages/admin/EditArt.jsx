import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditArt = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        isFeatured: false,
        image: null,
    });

    const [previewImage, setPreviewImage] = useState(null);

    // ✅ Fetch existing art data
    useEffect(() => {
        const fetchArt = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/art/${id}`);
                const { name, description, isFeatured, image } = res.data;
                setFormData({
                    name,
                    description,
                    isFeatured,
                    image: null,
                });
                setPreviewImage(`http://localhost:5000/uploads/${image}`);
            } catch (err) {
                console.error("Error fetching art:", err);
            }
        };

        fetchArt();
    }, [id]);

    // ✅ Handle form input changes
    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        if (type === "checkbox") {
            setFormData((prev) => ({ ...prev, [name]: checked }));
        } else if (type === "file") {
            const file = files[0];
            setFormData((prev) => ({ ...prev, image: file }));
            setPreviewImage(URL.createObjectURL(file));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    // ✅ Submit updated data
    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("name", formData.name);
        data.append("description", formData.description);
        data.append("isFeatured", formData.isFeatured);
        if (formData.image) {
            data.append("image", formData.image);
        }

        try {
            await axios.put(`http://localhost:5000/api/art/${id}`, data);
            setSuccessMessage("✅ Art updated successfully!");
            setErrorMessage("");
            setTimeout(() => {
                navigate("/admin/all-arts");
            }, 1500);
        } catch (err) {
            console.error("Error updating art:", err);
            setErrorMessage("❌ Update failed. Please try again.");
            setSuccessMessage("");
        }
    };


    return (
        <div className="p-6 max-w-xl mx-auto bg-white shadow-lg rounded-md">
            <h2 className="text-2xl font-semibold mb-4">Edit Art</h2>
            
            {successMessage && (
                <div className="mb-4 p-3 bg-green-100 border border-green-300 text-green-800 rounded">
                    {successMessage}
                </div>
            )}
            {errorMessage && (
                <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-800 rounded">
                    {errorMessage}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Field */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                        required
                    />
                </div>

                {/* Description Field */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Description:</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                        rows={4}
                        required
                    />
                </div>

                {/* Image Upload */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Image:</label>
                    <input
                        type="file"
                        name="image"
                        onChange={handleChange}
                        accept="image/*"
                        className="mt-1 block"
                    />
                    {previewImage && (
                        <img
                            src={previewImage}
                            alt="Preview"
                            className="mt-2 h-40 w-auto object-contain border"
                        />
                    )}
                </div>

                {/* Featured Checkbox */}
                <div className="flex items-center">
                    <input
                        type="checkbox"
                        name="isFeatured"
                        checked={formData.isFeatured}
                        onChange={handleChange}
                        className="mr-2"
                    />
                    <label className="text-sm font-medium text-gray-700">Featured</label>
                </div>

                {/* Submit Button */}
                <div>
                    <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Update Art
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditArt;
