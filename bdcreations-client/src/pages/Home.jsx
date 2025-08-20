import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import FeaturedProducts from "../components/FeaturedProducts";
import WhyChooseUs from "../components/WhyChooseUs";
import CategoryScrolling from "../components/categoryScrolling";
import Testimonials from "../components/testimonials";
import Discount from "../components/discount";
import FeaturedArt from "../components/FeaturedArt";
import MeetTheArtists from "../components/MeetTheArtists";




function Home() {
  return (
    <div className="w-full bg-[#101928] text-white overflow-hidden">

      {/* Hero Section */}
      <div className="py-20 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between relative">

        {/* Background Circles */}
        <div className="absolute w-96 h-96 bg-[#5567dc] rounded-full blur-[150px] top-[-100px] left-[-100px] opacity-30 z-0"></div>
        <div className="absolute w-96 h-96 bg-[#3b4cbf] rounded-full blur-[150px] bottom-[-100px] right-[-100px] opacity-20 z-0"></div>

        {/* Text Column */}
        <motion.div
          className="md:w-1/2 z-10 text-center md:text-left space-y-6"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Redefining Fashion & Lifestyle
          </h1>
          <p className="text-blue-100 text-lg max-w-lg">
            Sustainable. Stylish. Delivered to your door — with love and quality that lasts.
          </p>

          <div className="grid grid-cols-2 gap-3 text-sm text-blue-200">
            <div>✨ Handcrafted Designs</div>
            <div>🌱 Eco-Friendly</div>
            <div>📦 Local Products</div>
            <div>💎 Premium Quality</div>
          </div>

          <Link
            to="/products"
            className="inline-block bg-[#5567dc] hover:bg-[#687af5] text-white px-6 py-3 rounded-full text-lg mt-4 transition-all"
          >
            🛍️ Start Shopping
          </Link>
        </motion.div>

        {/* Image */}
        <motion.div
          className="md:w-1/2 mt-12 md:mt-0 z-10"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img
            src="/hero4.jpg"
            alt="Hero"
            className="rounded-xl shadow-lg max-h-[500px] mx-auto "
            />
        </motion.div>
      </div>

      {/* More sections will go here with consistent dark background */}

      {/* Category Scrolling Section */}
      <CategoryScrolling />

      {/* Featured Products Section */}
      <FeaturedProducts />

      {/* Featured art  Section */}
      <FeaturedArt />

      <MeetTheArtists />
      
      {/* Why choose us  Section */}
      <WhyChooseUs />

      {/* testomonial section */}
      <Testimonials />

      {/* Discoun and Contact section */}
      <Discount />

    </div>
  );
}

export default Home;
