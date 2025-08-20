import React from 'react';
import "swiper/css/bundle";

function categoryScrolling() {
    return (
        <section className="w-full bg-[#d3d5d4] py-10 overflow-hidden">
        <h2 className="text-center text-xl md:text-2xl font-semibold text-[#101928] mb-6">
          Shop by Categories
        </h2>

        <div className="relative w-full h-24 md:h-32">
          <div className="absolute flex gap-0 items-center animate-scroll-equal w-[200%] px-4 md:px-10">


            {Array(2).fill(0).map((_, i) => (
              <React.Fragment key={i}>
                <div className="flex justify-around w-full">
                  <img src="/category/bracelet.png" alt="Bracelet" className="h-16 w-16 md:h-24 md:w-24 object-contain" />
                  <img src="/category/macrame.png" alt="Ring" className="h-16 w-16 md:h-24 md:w-24 object-contain" />
                  <img src="/category/safty.png" alt="Handbag" className="h-16 w-16 md:h-24 md:w-24 object-contain" />
                  <img src="/category/rakhi.png" alt="Shoes" className="h-16 w-16 md:h-24 md:w-24 object-contain" />
                  <img src="/category/Hkeyring.png" alt="Earrings" className="h-16 w-16 md:h-24 md:w-24 object-contain" />
                  <img src="/category/heart.png" alt="Caps" className="h-16 w-16 md:h-24 md:w-24 object-contain" />
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    );
}

export default categoryScrolling;
