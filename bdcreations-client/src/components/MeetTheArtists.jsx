import React from "react";
import { Instagram } from "lucide-react";

const MeetTheArtist = () => {
  const artist = {
    name: "Meera Patel",
    bio: `Meera is a passionate textile artist known for her elegant, handcrafted macramé creations. Her designs are inspired by traditional Indian motifs blended with minimalist modern aesthetics. Every knot she ties carries a story of culture, creativity, and craft.`,
    image: "/images/artist.jpg",
    instagram: "https://www.instagram.com/pencil_vibes00?igsh=MWtlZDh4djZ6a3F4eg==",
  };

  return (
    <div className="bg-[#0f172a] text-[#f8f3eb] py-16 px-6">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-center text-[#e6b673] mb-12">
        Meet the Artist
      </h2>

      {/* Content layout */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-10">
        {/* Image */}
        <div className="flex-shrink-0">
          <img
            src={artist.image}
            alt={artist.name}
            className="w-72 h-72 object-cover rounded-full border-4 border-[#e6b673] shadow-lg transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Artist Info */}
        <div className="text-center md:text-left space-y-5 max-w-xl">
          <h3 className="text-2xl font-semibold">{artist.name}</h3>
          <p className="text-[#cfcfcf] text-sm leading-relaxed">{artist.bio}</p>

          <div className="mt-4 flex justify-center md:justify-start">
            <a
              href={artist.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#e6b673] border border-[#e6b673] px-4 py-2 rounded-full hover:bg-[#e6b673] hover:text-black transition"
            >
              <Instagram size={20} />
              Follow on Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetTheArtist;
