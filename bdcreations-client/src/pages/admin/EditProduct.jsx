import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    stock: "",
    image: "",
    category: "",  // <-- added category
  });


  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" or "error"

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const storedUser = localStorage.getItem("bd_user");
    const token = storedUser ? JSON.parse(storedUser).token : null;

    try {
      const res = await fetch(`http://localhost:5000/api/admin/update-product/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(product),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Product updated successfully!");
        setMessageType("success");

        setTimeout(() => {
          setMessage("");
          navigate("/admin/products");
        }, 2000);
      } else {
        setMessage(`❌ Failed: ${data.message}`);
        setMessageType("error");
      }
    } catch (err) {
      console.error("Update error", err);
      setMessage("❌ Something went wrong. Please try again.");
      setMessageType("error");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Edit Product</h2>

      {message && (
        <div
          className={`p-3 mb-4 rounded ${messageType === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input name="name" value={product.name} onChange={handleChange} placeholder="Name" className="border p-2" />
        <input name="price" value={product.price} onChange={handleChange} placeholder="Price" className="border p-2" />
        <input name="image" value={product.image} onChange={handleChange} placeholder="Image URL" className="border p-2" />
        <input name="stock" value={product.stock} onChange={handleChange} placeholder="Stock" className="border p-2" />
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
      <option value="fancy">Fancy Item</option>
    </>
  )}

  {/* Macrame Subcategories */}
  {product.category === "macrame" && (
    <>
      <option value="wall-hanging">Wall Hanging</option>
      <option value="planter">Planter</option>
      <option value="bracelet">Bracelet</option>
      <option value="accessory">Accessory</option>
    </>
  )}
</select>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="featured"
            checked={product.featured}
            onChange={(e) => setProduct({ ...product, featured: e.target.checked })}
          />
          <span>Mark as Featured Product</span>
        </label>
        
        <textarea name="description" value={product.description} onChange={handleChange} placeholder="Description" className="border p-2" />
        <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Update</button>
      </form>
    </div>
  );
}

export default EditProduct;
