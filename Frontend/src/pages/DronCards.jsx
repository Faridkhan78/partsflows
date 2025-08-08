// components/DroneCard.jsx
// import React from 'react';
// import { Link } from 'react-router-dom';

// const DroneCard = ({ drone }) => {
//   return (
//     <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg hover:scale-105 transition w-full max-w-sm mx-auto">
//       <img
//         src={drone.image}
//         alt={drone.name}
//         className="w-full h-60 object-cover rounded-md"
//       />

//       <div className="mt-4 space-y-2">
//         <h3 className="text-xl font-semibold text-gray-800">{drone.name}</h3>

//         <div className="flex items-center gap-2 text-sm text-gray-600">
//           <span className="bg-green-500 text-white px-2 py-0.5 rounded">{drone.rating} ★</span>
//           <span>{drone.ratings} Ratings</span>
//           <span>·</span>
//           <span>{drone.reviews} Reviews</span>
//         </div>

//         <div className="text-xl font-bold text-gray-800">
//           ₹{drone.price}
//           <span className="text-sm text-gray-500 line-through ml-2">₹{drone.originalPrice}</span>
//           <span className="text-green-600 text-sm ml-2">{drone.discount}% off</span>
//         </div>

//         <ul className="text-sm text-gray-700 list-disc ml-5 space-y-1">
//           {drone.features.map((f, i) => <li key={i}>{f}</li>)}
//         </ul>

//         <div className="flex justify-between mt-4">
//           <Link
//             to={`/product/${drone.id}`}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
//           >
//             🔍 View Details
//           </Link>
//           <button className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 text-sm">
//             🛒 Add to Cart
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DroneCard;

import React from 'react';

const DroneCard = () => {
  return (
    <div className="max-w-4xl mx-auto mt-10 p-4 bg-white shadow-lg  hover:shadow-lg hover:scale-105 transition rounded-lg grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Image Section */}
      <div className="flex justify-center items-center">
        <img
          src="https://images.unsplash.com/photo-1527619617924-8386a8c5afef?q=80&w=934&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" // Replace with actual drone image if needed
          alt="Drone"
          className="rounded-xl object-cover w-full max-w-sm"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-1">
            DJI Mini 2 SE – Lightweight Foldable Drone with 2.7K Camera
          </h2>
          <p className="text-green-600 text-sm font-medium mb-1">4.5★ (1,245 Ratings & 312 Reviews)</p>

          <div className="text-xl font-bold text-gray-800 mb-2">
            ₹28,999
            <span className="text-sm text-gray-500 line-through ml-2">₹36,000</span>
            <span className="text-green-600 text-sm ml-2">19% off</span>
          </div>

          <div className="space-y-1 text-sm text-gray-700">
            <p className="text-green-700 font-medium">✔ Special Price: Limited Period Offer</p>
            <p>📷 2.7K HD Camera, 3-axis gimbal, 10km transmission</p>
            <p>⚡ 31-min max flight time, GPS return-to-home</p>
            <p>🧳 Foldable & lightweight – under 249g</p>
            <p>💡 Perfect for beginners & travel enthusiasts</p>
          </div>
        </div>

        <div className="mt-4 flex gap-4">
          <button className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition">
            🛒 Add to Cart
          </button>
          <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition">
            ⚡ Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default DroneCard;
