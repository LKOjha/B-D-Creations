import React from "react";

const images = [
    "/artworks/art1.jpg",
    "/artworks/art2.jpg",
    "/artworks/art3.jpg",
    "/artworks/art4.jpg",
    "/artworks/art5.jpg",
    "/artworks/art6.jpg"
];

const ArtHero = () => {
    return (
        <div className="relative overflow-hidden py-16 px-4 text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-[#201315] mb-12">
                A Novel Space For Artists & Collectors <br />
                To Celebrate Creativity & Artistry
            </h1>

            {/* Animated image strip */}

            <div className="flex gap-6 animate-scroll w-max">
                {[...images, ...images].map((src, index) => (
                    <img
                        key={index}
                        src={src}
                        alt={`art-${index}`}
                        className={`w-60 h-80 object-cover rounded-xl shadow-md transition-transform duration-300 ease-in-out hover:scale-105
                        ${index % 4 === 0 ? 'rotate-3' : index % 4 === 1 ? '-rotate-2' : index % 4 === 2 ? 'rotate-1' : '-rotate-1'}`}
                    />
                ))}
            </div>

        </div>
    );
};

export default ArtHero;
