import React from "react";

const Hero = () => {
  return (
    <div className="bg-gray-100 py-12 px-6 flex flex-col md:flex-row items-center">
      <div className="flex-1 text-center md:text-left">
        <h2 className="text-xl text-gray-500">World Best Quality</h2>
        <h1 className="text-4xl font-bold text-black mb-4">New Car Parts</h1>
        <p className="text-gray-600 mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do.</p>
        <button className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700">Shopping Now</button>
      </div>
      <div className="flex-1">
        <img src="https://i.imgur.com/oU4d1F5.png" alt="Car Part" className="w-full" />
      </div>
    </div>
  );
};

export default Hero;
