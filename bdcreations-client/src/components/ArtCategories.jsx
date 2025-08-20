import React from "react";

const categories = [
  {
    title: "Realism Art",
    description: "Realism is a style of art that aims to depict subjects as they appear in real life, without idealization or exaggeration. Artists working in this style strive for accuracy and detail.",
    bgColor: "bg-yellow-100",
    rotate: "-rotate-2",
  },
  {
    title: "Abstract Art",
    description: "Abstract art is a style that does not attempt to represent an accurate depiction of visual reality. Instead, abstract artists use shapes, colors, and forms to create compositions that are non-representational or distorted.",
    bgColor: "bg-rose-100",
    rotate: "rotate-1",
  },
  {
    title: "Impressionism Art",
    description: "Impressionism is a style of art that emerged in the 19th century and is characterized by its emphasis on capturing the fleeting effects of light and atmosphere.",
    bgColor: "bg-indigo-100",
    rotate: "-rotate-1",
  },
];

const ArtCategories = () => {
  return (
    <section className="py-20 bg-pink-50 text-center px-4">
      <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-12">
        Types of Art & Their Importance
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {categories.map((cat, i) => (
          <div
            key={i}
            className={`h-60 transition-all duration-300 transform hover:scale-105 hover:rotate-0 rounded-3xl shadow-xl p-8 text-left ${cat.bgColor} ${cat.rotate}`}
          >

            <h3 className="text-2xl font-semibold mb-2 text-gray-900">
              {cat.title}
            </h3>
            <p className="text-gray-600">{cat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ArtCategories;