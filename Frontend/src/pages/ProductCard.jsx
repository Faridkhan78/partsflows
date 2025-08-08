import React, { useState } from "react";
import DroneDetails from "./DroneDetails"; // Import your details component

const ProductCard = () => {
  const [showDetails, setShowDetails] = useState(false);

  const handleClick = () => {
    setShowDetails(true);
  };

  return (
    <>
      {!showDetails ? (
        <div
          className="relative bg-gray-100 p-4 rounded-xl aspect-square overflow-hidden shadow hover:shadow-lg hover:scale-105 transition cursor-pointer"
          onClick={handleClick}
        >
          <img
            src="https://images.unsplash.com/photo-1726738952377-5d7b75d537b4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODh8fGF1dG8lMjBwYXJ0c3xlbnwwfHwwfHx8MA%3D%3D"
            alt="Tools"
            className="w-full h-full object-cover rounded"
          />

          {/* Overlay Text */}
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black bg-opacity-30">
            <h2 className="text-white text-2xl font-bold">Drone</h2>
          </div>
        </div>
      ) : (
        <DroneDetails onBack={() => setShowDetails(false)} />
      )}
    </>
  );
};

export default ProductCard;
