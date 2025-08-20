import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/bundle";
import { FaQuoteLeft } from "react-icons/fa";
import testimonialsData from "../data/testimonials.json";


function testimonialSlider() {
    return (
        <section className="bg-[#ffe4e6] text-white py-16 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
            
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">


                    {/* Left side - Title and CTA */}
                    <div>
                        <div className="text-5xl text-[#5ecd72] mb-4">
                            <FaQuoteLeft />
                        </div>
                        <h2 className="text-2xl md:text-3xl text-[#000000] font-bold mb-4">
                            Connect with other members
                        </h2>
                        <p className="text-black mb-4">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam
                            nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.
                        </p>
                        <button className="mt-2 px-5 py-2 bg-[#5ecd72] hover:bg-[#45be5c] rounded text-white ">
                            <a target="main" href="https://wa.me/7489819134">Connect now → </a>
                        </button>
                    </div>

                    {/* Right side - Swiper Carousel */}
                    {/* <div className="mt-6"> */}
                    <div className="w-full max-w-full overflow-hidden mt-6">

                        <Swiper
                            modules={[Navigation, Pagination]}
                            spaceBetween={20}
                            slidesPerView={1}
                            navigation={{
                                nextEl: ".swiper-button-next-custom",
                                prevEl: ".swiper-button-prev-custom",
                            }}
                            pagination={{ el: ".swiper-pagination-custom", clickable: true }}
                            breakpoints={{
                                 0: { slidesPerView: 1 },
                                768: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 },
                            }}
                            className="w-full"
                        >
                            {/* Slides here */}

                            {testimonialsData.map((t, i) => (
                                <SwiperSlide key={i}>
                                    {/* <div className="bg-white text-[#101928] rounded-lg shadow p-4 h-full flex flex-col justify-between"> */}
                                    <div className=" mx-auto bg-white text-[#101928] rounded-lg shadow p-4 flex flex-col justify-between">
                                        <img
                                            src={t.image}
                                            alt={t.name}
                                            className="w-full h-40 object-cover rounded-t mb-3"
                                        />
                                        <div className="text-[#5ecd72]  text-2xl">
                                            <FaQuoteLeft />
                                        </div>
                                         <p className="mt-2">{t.quote}</p>
                                        <p className="font-bold mt-2">{t.name}</p>
                                        <p className="text-sm italic text-gray-500">
                                            {t.company}
                                        </p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <div className="flex justify-center items-center gap-4 mt-4 ">
                            <button
                                className=" text-white p-2 bg-[#5ecd72] rounded shadow hover:bg-[#49c560] swiper-button-prev-custom"
                            >
                                <img className=" text-white " src="left.svg" alt="" />

                            </button>
                            <button
                                className=" text-white p-2 bg-[#5ecd72] rounded shadow hover:bg-[#49c560] swiper-button-next-custom"
                            >
                                <img color="white" src="right.svg" alt="" />

                            </button>
                        </div>

                        <div className="swiper-pagination-custom mt-3 flex justify-center gap-2" />

                    </div>
                </div>
            </div>
        </section >
    );
}

export default testimonialSlider;
