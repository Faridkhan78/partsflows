import React, { useState } from "react";

// Image list
const images = [
  "https://media.istockphoto.com/id/https://images.unsplash.com/photo-1534882673463-e4781854e9b4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODB8fGF1dG8lMjBwYXJ0c3xlbnwwfHwwfHx8MA%3D%3D/photo/auto-parts.webp?a=1",
  "https://media.istockphoto.https://images.unsplash.com/photo-1621579159856-d5251fd2b5c7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTV8fGF1dG8lMjBwYXJ0c3xlbnwwfHwwfHx8MA%3D%3D/id/489144210/photo/spare-car-parts.webp?a=1",
  "https://media.istockphoto.com/id/517188688/photo/engine-part.webp?a=1",
  "https://media.istockphoto.com/id/1173553199/photo/mechanical-tools.webp?a=1",
];

// Example card titles
const titles = ["Engine", "Brake", "Suspension", "Gearbox"];

const Homepage = () => {
  const [imageIndexes, setImageIndexes] = useState(Array(titles.length).fill(0));

  const handleCardClick = (cardIndex) => {
    setImageIndexes((prev) =>
      prev.map((val, idx) => (idx === cardIndex ? (val + 1) % images.length : val))
    );
  };

  return (
    <section className="py-20 bg-white">
      <h2 className="text-3xl font-bold text-center mb-10">Famous Shop</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {titles.map((title, idx) => (
          <div
            key={idx}
            onClick={() => handleCardClick(idx)}
            className="cursor-pointer bg-gray-100 p-4 rounded-xl aspect-square overflow-hidden shadow hover:shadow-lg hover:scale-105 transition"
          >
            <img
              src={images[imageIndexes[idx]]}
              alt={title}
              className="w-full h-full object-cover rounded"
            />
            <p className="mt-2 text-center font-medium">{title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Homepage;
