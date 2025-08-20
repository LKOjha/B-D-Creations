import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";
import { useLocation } from "react-router-dom";

function Footer() {
  const location = useLocation();
  const isGalleryPage = location.pathname === "/gallery"; 
  const navBg = isGalleryPage ? "bg-[#BC7278]" : "bg-[#101928]";
  
  return (
    <footer className={`bg-[#101928] text-white px-6 pt-12 pb-6    transition-colors duration-300`}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">

        {/* Logo & About */}
        <div>
          <h2 className="text-2xl font-bold mb-3"><Link to="/" className="hover:text-white">B&D Creations</Link></h2>
          <p className="text-blue-100 leading-relaxed">
            Premium fashion & lifestyle products, crafted with love & delivered with care.
          </p>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="font-semibold text-base mb-3">Explore</h3>
          <ul className="space-y-1 text-blue-100">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/products" className="hover:text-white">Products</Link></li>
            <li><Link to="/gallery" className="hover:text-white">Art Gallery</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            
            <li><Link to="/admin-login" className="inline-block mt-2 bg-[#5567dc] text-white px-3 py-1.5 rounded-full hover:bg-[#687af5] transition-all text-sm">
              Admin Login
            </Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold text-base mb-3">Support</h3>
          <ul className="space-y-1 text-blue-100">
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link to="/returns" className="hover:text-white">Return Policy</Link></li>
            <li><Link to="/shipping" className="hover:text-white">Shipping Info</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Newsletter & Social */}
        <div>
          <h3 className="font-semibold text-base mb-3">Get Updates</h3>
          <div className="flex items-center mb-4">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 rounded-l-md text-black text-sm outline-none"
            />
            <button className="bg-[#5567dc] px-3 py-2 rounded-r-md hover:bg-[#687af5] transition text-white text-sm">
              ➜
            </button>
          </div>
          <h3 className="font-semibold text-base mb-2">Be Social</h3>
          <div className="flex space-x-3 text-lg text-white">
            <a target="main" href="https://www.instagram.com/pencil_vibes00?igsh=MWtlZDh4djZ6a3F4eg=="><FaInstagram className="hover:text-blue-400" /></a>
            <a target="main" href="https://youtube.com/@pencil_vibes00?si=v47WO1S3tCnrDvZr "><FaYoutube className="hover:text-blue-400" /></a>
            <a target="main" href="#"><FaFacebookF className="hover:text-blue-400" /></a>
            <a target="main" href="#"><FaTiktok className="hover:text-blue-400" /></a>
          </div>
        </div>
      </div>

      <div className="text-center text-blue-200 text-xs mt-10 border-t border-blue-700 pt-4">
        © 2025 B&D Creations. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
