import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const storedUser = localStorage.getItem("bd_user");
    const token = storedUser ? JSON.parse(storedUser).token : null;

    if (!token) return navigate("/admin-login");

    const formData = new FormData();
    for (let key in product) {
      formData.append(key, product[key]);
    }
    if (imageFile) {
      formData.append("image", imageFile);
    }

    try {
      const res = await fetch("http://localhost:5000/api/admin/add-product", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Product added!");
        setProduct({ name: "", description: "", price: "", category: "", stock: "" });
        setImageFile(null);
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Upload failed.");
    }

    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg border mt-8">
      <h2 className="text-2xl font-bold mb-6 text-[#201315]">Add New Product</h2>

      {message && <div className="mb-4 text-sm text-green-700">{message}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" onChange={handleChange} value={product.name} placeholder="Product Name" required className="w-full p-3 border rounded-md" />
        <textarea name="description" onChange={handleChange} value={product.description} placeholder="Description" required className="w-full p-3 border rounded-md" />
        <input name="price" type="number" onChange={handleChange} value={product.price} placeholder="Price" required className="w-full p-3 border rounded-md" />
        {/* Category Dropdown */}
        <select
          name="category"
          value={product.category}
          onChange={handleChange}
          className="border p-2"
        >
          <option value="">-- Select Category --</option>
          <option value="resin">Resin</option>
          <option value="macrame">Macrame</option>
        </select>

        {/* Subcategory Dropdown */}
        <select
          name="subcategory"
          value={product.subcategory}
          onChange={handleChange}
          className="border p-2"
        >
          <option value="">-- Select Subcategory --</option>

          {/* Resin Subcategories */}
          {product.category === "resin" && (
            <>
              <option value="keychain">Keychain</option>
              <option value="rakhi">Rakhi</option>
              <option value="home-decor">Home Decor</option>
              <option value="frame">Photo Frame</option>
              <option value="fancy">Fancy Item</option>
            </>
          )}

          {/* Macrame Subcategories */}
          {product.category === "macrame" && (
            <>
              <option value="key-ring">Key Rings</option>
              <option value="bracelet">Bracelet</option>
              <option value="safty">Safty Tools</option>
              <option value="accessory">Accessory</option>
            </>
          )}
        </select>


        <input name="stock" type="number" onChange={handleChange} value={product.stock} placeholder="Stock" className="w-full p-3 border rounded-md" />

        {/* Image Upload */}
        <input type="file" onChange={handleImageChange} accept="image/*" className="w-full p-2 border rounded-md" />

        <button type="submit" className="w-full bg-[#e76d57] text-white py-3 rounded-md hover:bg-[#cf5c48] transition">
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
