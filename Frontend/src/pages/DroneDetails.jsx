import React from "react";
import { useNavigate } from "react-router-dom";

const droneProducts = [
  {
    image:
      "https://images.unsplash.com/photo-1527619617924-8386a8c5afef?q=80&w=934&auto=format&fit=crop",
    name: "Phantom Drone X5",
    BatteryLife: "30 minutes",
    Camera: "4K Ultra HD",
    Range: "5 km",
    Price: "₹59,999",
  },
  {
    image:
      "https://media.istockphoto.com/id/1125095053/photo/male-tourist-launching-drone-from-hand-in-beautiful-sunset-in-woodland.jpg?s=612x612&w=0&k=20&c=8PTriVNw6w2CsVVRTq8ClgbDK5wGVbB_COmXqDW24o0=",
    name: "AeroTech Zoomer V2",
    BatteryLife: "45 minutes",
    Camera: "1080p HD",
    Range: "3 km",
    Price: "₹35,000",
  },
  {
    image:
      "https://images.unsplash.com/photo-1574220593134-3910065a19e1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    name: "SkyPro S10",
    BatteryLife: "60 minutes",
    Camera: "8K Super HD",
    Range: "7 km",
    Price: "₹69,999",
  },
  {
    image:
      "https://images.unsplash.com/photo-1668700287442-599f7156bfb3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHBhcnRzJTIwb2YlMjBkcm9uZXxlbnwwfHwwfHx8MA%3D%3D",
    name: "Drone Motor Kit",
    BatteryLife: "25 minutes",
    Camera: "720p",
    Range: "1.5 km",
    Price: "₹19,999",
  },
   {
    image:
      "https://images.unsplash.com/photo-1538787371639-6bd01dfe29b4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZHJvbmUlMjBwYXJ0c3xlbnwwfHwwfHx8MA%3D%3D",
    name: "Drone Motor Kit",
    BatteryLife: "25 minutes",
    Camera: "720p",
    Range: "1.5 km",
    Price: "₹19,999",
  },
  {
    image:
      "https://images.unsplash.com/photo-1580129371630-5579dd9849d9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzR8fGRyb25lJTIwcGFydHN8ZW58MHx8MHx8fDA%3D",
    name: "Drone Motor Kit",
    BatteryLife: "25 minutes",
    Camera: "720p",
    Range: "1.5 km",
    Price: "₹19,999",
  },
  {
    image:
      "https://images.unsplash.com/photo-1514144385048-7d9b93766a5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fGRyb25lJTIwcGFydHN8ZW58MHx8MHx8fDA%3D",
    name: "Drone Motor Kit",
    BatteryLife: "25 minutes",
    Camera: "720p",
    Range: "1.5 km",
    Price: "₹19,999",
  },
  {
    image:
      "https://images.unsplash.com/photo-1574281813600-35ebf11ce767?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fGRyb25lJTIwcGFydHN8ZW58MHx8MHx8fDA%3D",
    name: "Drone Motor Kit",
    BatteryLife: "25 minutes",
    Camera: "720p",
    Range: "1.5 km",
    Price: "₹19,999",
  }
  
];

const DroneDetails = ({ image, name, BatteryLife, Camera, Range, Price }) => {
  const navigat = useNavigate();
  const handleBack = () => {
    navigat("/#shop");
  };

  return (
    <>
      <div className="p-6 bg-white rounded-lg shadow-lg">
        <button
          // onClick={onBack}
          onClick={handleBack}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Back
        </button>
        <h1 className="text-3xl font-bold mb-2">Drone Product Details</h1>
        <p>This is the detailed view of the drone or product.</p>
      </div>

      <section id="shop" className="py-20 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">Drone Parts</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
         

          {droneProducts.map((drone, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm w-full hover:shadow-lg hover:scale-105 transition duration-300 border border-gray-200"
            >
              <img
                src={drone.image}
                alt={drone.name}
                className="w-full h-30 object-cover"
              />
              <div className="p-6 space-y-3 text-left">
                <h3 className="text-xl font-semibold text-gray-800">
                  {drone.name}
                </h3>
                <div className="space-y-1 text-sm text-gray-700">
                  <p>
                    <span className="font-medium">Battery Life:</span>{" "}
                    {drone.BatteryLife}
                  </p>
                  <p>
                    <span className="font-medium">Camera:</span> {drone.Camera}
                  </p>
                  <p>
                    <span className="font-medium">Range:</span> {drone.Range}
                  </p>
                  <p>
                    <span className="font-medium">Price:</span> {drone.Price}
                  </p>
                </div>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-900 transition text-sm w-full">
                  🔍 View More Details
                </button>
              </div>
            </div>
          ))}
          {/*  */}
        </div>
      </section>
    </>
  );
};
export default DroneDetails;
