import React from 'react';


const items = [
  { name: "New list", image: "https://in.pinterest.com/pin/142496775705448550.png/" },
  { name: "Basic item", image: "https://in.pinterest.com/pin/142496775705448550/" },
  { name: "Tools", image:"https://i.pinimg.com/1200x/1a/57/bc/1a57bcac38f288a548fa8cf8b8c1f37d.jpg" },
  { name: "Battery Li-po", image: "/images/battery-lipo.jpg" },
  { name: "Battery Li-ion", image: "/images/battery-liion.jpg" },
  { name: "Drone Parts", image: "/images/drone.jpg" },
  { name: "Speaker", image: "/images/speaker.jpg" },
  { name: "Modules", image: "/images/modules.jpg" },
  { name: "Components", image: "/images/components.jpg" },
  { name: "LED", image: "/images/led.jpg" },
];

const Shop = () => {
  return (
    <div className="p-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {items.map((item, index) => (
        <div
          key={index}
          className="relative group overflow-hidden rounded-xl shadow-md cursor-pointer"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-300 ease-in-out"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition duration-300 flex items-center justify-center">
            <p className="text-white text-lg font-semibold">{item.name}</p>
          </div>
        </div>
      ))}
    </div>


  );
};

export default Shop;
