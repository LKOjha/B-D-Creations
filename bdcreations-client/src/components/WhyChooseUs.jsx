import { FaClock, FaStar, FaUndoAlt, FaHandHoldingHeart, FaCalendarAlt, FaCog } from "react-icons/fa";

function WhyChooseUsSection() {
  return (
    <section className="bg-[#f8f3eb] py-12 px-6 md:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr_1.6fr] gap-0">

        {/* Right Column - WHY CHOOSE US */}
        <div className="order-1 lg:order-3 flex flex-col h-full">
          <div className="flex-1 min-h-[50%] bg-white flex flex-col justify-center px-6 py-8">
            <h2 className="text-3xl sm:text-4xl font-bold leading-snug text-black mb-1">
              WHY <span className="text-[#5567dc]">CHOOSE</span> US?
            </h2>
            <p className="text-gray-600 text-sm">
              Everyday we work hard to make life of our clients better and happier.
            </p>
          </div>

          <div className="flex flex-1 min-h-[50%]">
            <div className="w-1/2 bg-[#101928] text-white flex flex-col items-center justify-center px-4 py-6 text-center">
              <FaCalendarAlt className="text-2xl mb-2" />
              <h3 className="font-semibold text-lg">Easy Returns</h3>
              <p className="text-xs mt-1">Hassle-free return process.</p>
            </div>
            <div className="w-1/2 bg-black text-white flex flex-col items-center justify-center px-4 py-6 text-center">
              <FaCog className="text-2xl mb-2" />
              <h3 className="font-semibold text-lg">Handmade</h3>
              <p className="text-xs mt-1">Every piece crafted with love.</p>
            </div>
          </div>
        </div>

        {/* Middle Column - Image */}
        <div className="order-2 lg:order-2 h-full w-full">
          <img
            src="/hero3.jpg"
            alt="Hero"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Left Column - Premium & On Time */}
        <div className="order-3 lg:order-1 flex flex-col h-full">
          <div className="flex-1 min-h-[50%] bg-[#101928] text-white flex flex-col items-center justify-center px-4 py-6 text-center">
            <FaStar className="text-2xl mb-2" />
            <h3 className="font-semibold text-lg">Premium Quality</h3>
            <p className="text-xs mt-1">Top-notch products only.</p>
          </div>
          <div className="flex-1 min-h-[50%] bg-white text-[#101928] flex flex-col items-center justify-center px-4 py-6 text-center">
            <FaClock className="text-2xl mb-2" />
            <h3 className="font-semibold text-lg">On-Time Delivery</h3>
            <p className="text-xs mt-1">Fast and safe delivery guaranteed.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
