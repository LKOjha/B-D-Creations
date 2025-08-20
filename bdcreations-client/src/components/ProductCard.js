function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 object-cover rounded mb-4"
      />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-600 mb-2">₹{product.price}</p>
      <button
        onClick={() => onAddToCart(product)}
        className="mt-auto bg-primary text-white px-4 py-2 rounded hover:bg-red-600 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
