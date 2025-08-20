import { useState, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartItems } = useContext(CartContext);
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("bd_user"));
  const isGalleryPage = location.pathname === "/gallery"; 

  const navBg = isGalleryPage ? "bg-[#BC7278]" : "bg-[#101928]";
  // const textColor = isGalleryPage ? "text-[#159DB1]" : "text-white";
  // const linkHoverColor = isGalleryPage ? "hover:text-[#e76d57]" : "hover:text-[#56382d]";

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Art Gallery", path: "/gallery" },
    // { name: "About", path: "/about" },
    // { name: "Contact", path: "/contact" },
    { name: "Cart", path: "/cart" },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false); // auto close on link click (optional)
  };

  return (
    <nav className={`w-full bg-[#101928] text-white shadow-md 
      ${navBg}  transition-colors duration-300`}
    >
    <div className = {`max-w-7xl mx-auto px-6 py-3 flex justify-between items-center `}>
        <Link to="/" className="text-xl font-bold">
          B&D Creations
        </Link>

        {/* Desktop Nav */}
        <div 
        // className="hidden md:flex bg-[#101928] rounded-full px-2 py-1 space-x-2"
          className={`hidden md:flex bg-[#101928] rounded-full px-2 py-1 space-x-2 
            ${navBg} transition-colors duration-300`}
        >


          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={` relative px-4 py-2 rounded-full flex items-center transition-all duration-300  ${isActive
                  ? "bg-white text-[#5567dc] font-semibold shadow-md"
                  : "text-white hover:bg-white/20"
            
                  }
                  `}
              >
                {item.name === "Cart" ? (
                  <>
                    🛒 <span className="ml-1">Cart</span>
                    {cartItems.length > 0 && (
                      <span className="absolute -top-1 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                        {cartItems.length}
                      </span>
                    )}
                  </>
                ) : (
                  item.name
                )}
              </Link>
            );
          })}

          {!user && (
            <Link
              to="/login"
              className={`px-4 py-2 rounded-full transition-all duration-300 ${location.pathname === "/login"
                ? "bg-white text-[#5567dc] font-semibold shadow-md"
                : "text-white hover:bg-white/20"
                }`}
            >
              Login
            </Link>
          )}

          {user && (
            <button
              onClick={() => {
                localStorage.removeItem("bd_user");
                localStorage.removeItem("isAdminLoggedIn");
                window.location.href = "/";
              }}
              className="px-4 py-2 text-red-100 hover:text-[#ffffff]"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-xl focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-[#101928] px-6 transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-[500px] py-4" : "max-h-0"
          }`}
      >
        <div className="flex flex-col space-y-3">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={handleLinkClick}
              className={`px-4 py-2 rounded-md transition-all duration-200 ${location.pathname === item.path
                ? "bg-white text-[#5567dc] font-semibold"
                : "text-white hover:bg-white/10"
                }`}
            >
              {item.name === "Cart" ? `🛒 Cart (${cartItems.length})` : item.name}
            </Link>
          ))}

          {!user && (
            <Link
              to="/login"
              onClick={handleLinkClick}
              className={`px-4 py-2 rounded-md transition-all duration-200 ${location.pathname === "/login"
                ? "bg-white text-[#5567dc] font-semibold"
                : "text-white hover:bg-white/10"
                }`}
            >
              Login
            </Link>
          )}

          {user && (
            <button
              onClick={() => {
                localStorage.removeItem("bd_user");
                localStorage.removeItem("isAdminLoggedIn");
                window.location.href = "/";
              }}
              className="px-4 py-2 text-red-100 hover:text-red-300 text-left"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
