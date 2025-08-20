import { useState, useEffect } from "react";

function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // 'success' or 'error'

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(data);
  }, []);

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleOrder =  async () => {
    const storedUser = localStorage.getItem("bd_user");
    const token = storedUser ? JSON.parse(storedUser).token : null;

    if (!token) {
      showMessage("Please login to place an order.", "error");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          cartItems,
          totalAmount: total,
          address,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        showMessage(`✅ Thank you ${name}, your order has been placed!`, "success");
        localStorage.removeItem("cart");

        setTimeout(() => {
          window.location.href = "/";
        }, 2000);
      } else {
        showMessage(`❌ Order failed: ${data.message}`, "error");
      }
    } catch (err) {
      console.error(err);
      showMessage("❌ Something went wrong while placing the order.", "error");
    }
  };

  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);

    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      {message && (
        <div
          className={`mb-4 px-4 py-2 rounded ${
            messageType === "success"
              ? "bg-green-100 text-green-700 border border-green-300"
              : "bg-red-100 text-red-700 border border-red-300"
          }`}
        >
          {message}
        </div>
      )}

      {cartItems.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <ul className="mb-4">
            {cartItems.map((item) => (
              <li key={item.id} className="mb-2 flex justify-between">
                <span>{item.name}</span>
                <span>₹{item.price}</span>
              </li>
            ))}
          </ul>

          <p className="font-semibold mb-4">Total: ₹{total}</p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleOrder();
            }}
            className="space-y-4"
          >
            <input
              className="w-full border px-4 py-2"
              type="text"
              placeholder="Full Name"
              value={name}
              required
              onChange={(e) => setName(e.target.value)}
            />
            <textarea
              className="w-full border px-4 py-2"
              placeholder="Shipping Address"
              value={address}
              required
              onChange={(e) => setAddress(e.target.value)}
            />

            <button
              type="submit"
              className="bg-[#f19f4e] text-white px-6 py-2 rounded hover:bg-red-600 transition"
            >
              Place Order
            </button>
          </form>
        </>
      )}
    </div>
  );
}

export default Checkout;
