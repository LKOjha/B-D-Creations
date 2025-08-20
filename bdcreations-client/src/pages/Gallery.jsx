import React from "react";
import ArtHero from "../components/ArtHero";
import ArtCategories from '../components/ArtCategories';
import ArtGallery from "../components/ArtGallery";
import TestimonialSlider from "../components/testimonialSlider";
// import Testimonials from "../components/testimonials";

const Gallery = () => {
  return (
    <div className="bg-[#fff0eb] min-h-screen">
      <ArtHero />
      <ArtCategories />
      <ArtGallery /> 
      <TestimonialSlider />
     
    </div>

  );
};

export default Gallery;
