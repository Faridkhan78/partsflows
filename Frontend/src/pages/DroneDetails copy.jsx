import React from "react";
import { useNavigate } from "react-router-dom";


const DroneDetails = ({ onBack }) => {
  const navigat = useNavigate();
  const handleBack = () => {
    navigat('/#shop');
  }
  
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
          {/* view details */}
          <div className="bg-gray-100 p-4 rounded-xl overflow-hidden shadow hover:shadow-lg hover:scale-105 transition w-full max-w-sm">
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1527619617924-8386a8c5afef?q=80&w=934&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Drone Tools"
              className="w-full h-30 object-cover rounded-md"
            />
            {/* content*/}

            <div className="p-6 space-y-3 text-left">
              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800">
                Phantom Drone X5
              </h3>

              {/* Details (Toggleable) */}

              <div className="space-y-1 text-sm text-gray-700">
                <p>
                  <span className="font-medium">Battery Life:</span> 30 minutes
                </p>
                <p>
                  <span className="font-medium">Camera:</span> 4K Ultra HD
                </p>
                <p>
                  <span className="font-medium">Range:</span> 5 km
                </p>
                <p>
                  <span className="font-medium">Price:</span> ₹49,999
                </p>
              </div>

              {/* Button */}
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition text-sm w-full">
                🔍 View More Details
              </button>
            </div>

            {/* Content */}
            {/* <div className="mt-4 text-center">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition text-sm">
                🔍 View Details
              </button>
            </div> */}
          </div>
          {/* /* /* Example Card */}

          {/* {/* Repeat more cards as needed * */}

          
          {/* squre */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm w-full hover:shadow-lg hover:scale-105 transition duration-300 border border-gray-200">
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1527619617924-8386a8c5afef?q=80&w=934&auto=format&fit=crop"
              alt="Drone Tools"
              className="w-full h-30 object-cover"
            />

            {/* Card Content */}
            <div className="p-6 space-y-3 text-left">
              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800">
                Phantom Drone X5
              </h3>
              {/* <p className="text-sm text-gray-600">
                Compact drone designed for professional photography and
                industrial use.
              </p> */}

              {/* Details (Toggleable) */}
              <div className="space-y-1 text-sm text-gray-700">
                <p>
                  <span className="font-medium">Battery Life:</span> 30 minutes
                </p>
                <p>
                  <span className="font-medium">Camera:</span> 4K Ultra HD
                </p>
                <p>
                  <span className="font-medium">Range:</span> 5 km
                </p>
                <p>
                  <span className="font-medium">Price:</span> ₹49,999
                </p>
              </div>

              {/* Button */}
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-900 transition text-sm w-full">
                🔍 View More Details
              </button>
            </div>
          </div>
          {/* new  */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm w-full hover:shadow-lg hover:scale-105 transition duration-300 border border-gray-200">
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1564648995771-54ef348ae3fc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fHBhcnRzJTIwb2YlMjBkcm9uZXxlbnwwfHwwfHx8MA%3D%3D"
              alt="Drone Tools"
              className="w-full h-30 object-cover"
            />

            {/* Card Content */}
            <div className="p-6 space-y-3 text-left">
              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800">
                Quadcopter Drones
              </h3>
              {/* <p className="text-sm text-gray-600">
                Compact drone designed for professional photography and
                industrial use.
              </p> */}

              {/* Details (Toggleable) */}
              <div className="space-y-1 text-sm text-gray-700">
                <p>
                  <span className="font-medium">Battery Life:</span> 30 minutes
                </p>
                <p>
                  <span className="font-medium">Camera:</span> 4K Ultra HD
                </p>
                <p>
                  <span className="font-medium">Range:</span> 5 km
                </p>
                <p>
                  <span className="font-medium">Price:</span> ₹49,999
                </p>
              </div>

              {/* Button */}
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-900 transition text-sm w-full">
                🔍 View More Details
              </button>
            </div>
          </div>
          {/* {} */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm w-full hover:shadow-lg hover:scale-105 transition duration-300 border border-gray-200">
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1668700287442-599f7156bfb3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHBhcnRzJTIwb2YlMjBkcm9uZXxlbnwwfHwwfHx8MA%3D%3D"
              alt="Drone Tools"
              className="w-full h-30 object-cover"
            />

            {/* Card Content */}
            <div className="p-6 space-y-3 text-left">
              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800">
                Drone Motor Kit
              </h3>
              {/* Details (Toggleable) */}
              <div className="space-y-1 text-sm text-gray-700">
                <p>
                  <span className="font-medium">Motor Type:</span> 2212 1000KV
                </p>
                <p>
                  <span className="font-medium">Propeller:</span> 1045 Carbon
                  Fiber
                </p>
                <p>
                  <span className="font-medium">Weight:</span> 120g (with
                  accessories)
                </p>
                <p>
                  <span className="font-medium">Price:</span> ₹3,499
                </p>
              </div>

              {/* Button */}
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-900 transition text-sm w-full">
                🔍 View More Details
              </button>
            </div>
          </div>
          {/*  */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm w-full hover:shadow-lg hover:scale-105 transition duration-300 border border-gray-200">
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1487304655522-c039cc299c9d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fHBhcnRzJTIwb2YlMjBkcm9uZXxlbnwwfHwwfHx8MA%3D%3D"
              alt="Drone Tools"
              className="w-full h-30 object-cover"
            />
            {/* Card Content */}
            <div className="p-6 space-y-3 text-left">
              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800">
                Brushless Motor
              </h3>
              {/* Details (Toggleable) */}
              <div className="space-y-1 text-sm text-gray-700">
                <p>
                  <span className="font-medium">Motor Type:</span> 2212 1000KV
                </p>
                <p>
                  <span className="font-medium">Propeller:</span> 1045 Carbon
                  Fiber
                </p>
                <p>
                  <span className="font-medium">Weight:</span> 120g (with
                  accessories)
                </p>
                <p>
                  <span className="font-medium">Price:</span> ₹3,499
                </p>
              </div>

              {/* Button */}
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-900 transition text-sm w-full">
                🔍 View More Details
              </button>
            </div>
          </div>

          {/*  */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm w-full hover:shadow-lg hover:scale-105 transition duration-300 border border-gray-200">
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1574220593134-3910065a19e1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Drone Tools"
              className="w-full h-30 object-cover"
            />

            {/* Card Content */}
            <div className="p-6 space-y-3 text-left">
              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800">
                Carbon Fiber
              </h3>
              {/* Details (Toggleable) */}
              <div className="space-y-1 text-sm text-gray-700">
                <p>
                  <span className="font-medium">Motor Type:</span> 2212 1000KV
                </p>
                <p>
                  <span className="font-medium">Propeller:</span> 1045 Carbon
                  Fiber
                </p>
                <p>
                  <span className="font-medium">Weight:</span> 120g (with
                  accessories)
                </p>
                <p>
                  <span className="font-medium">Price:</span> ₹3,499
                </p>
              </div>

              {/* Button */}
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-900 transition text-sm w-full">
                🔍 View More Details
              </button>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm w-full hover:shadow-lg hover:scale-105 transition duration-300 border border-gray-200">
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1671762672192-fcb66c4aacfd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fHBhcnRzJTIwb2YlMjBkcm9uZXxlbnwwfHwwfHx8MA%3D%3D"
              alt="Drone Tools"
              className="w-full h-30 object-cover"
            />

            {/* Card Content */}
            <div className="p-6 space-y-3 text-left">
              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800">
                FPV Racing Frame
              </h3>
              {/* Details (Toggleable) */}
              <div className="space-y-1 text-sm text-gray-700">
                <p>
                  <span className="font-medium">Motor Type:</span> 2212 1000KV
                </p>
                <p>
                  <span className="font-medium">Propeller:</span> 1045 Carbon
                  Fiber
                </p>
                <p>
                  <span className="font-medium">Weight:</span> 120g (with
                  accessories)
                </p>
                <p>
                  <span className="font-medium">Price:</span> ₹3,499
                </p>
              </div>

              {/* Button */}
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-900 transition text-sm w-full">
                🔍 View More Details
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm w-full hover:shadow-lg hover:scale-105 transition duration-300 border border-gray-200">
            {/* Image */}
            <img
              src="https://media.istockphoto.com/id/1125095053/photo/male-tourist-launching-drone-from-hand-in-beautiful-sunset-in-woodland.jpg?s=612x612&w=0&k=20&c=8PTriVNw6w2CsVVRTq8ClgbDK5wGVbB_COmXqDW24o0="
              alt="Drone Tools"
              className="w-full h-30 object-cover"
            />

            {/* Card Content */}
            <div className="p-6 space-y-3 text-left">
              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800">
                 foldable quadcopter drone 
              </h3>
              {/* Details (Toggleable) */}
              <div className="space-y-1 text-sm text-gray-700">
                <p>
                  <span className="font-medium">Motor Type:</span> 2212 1000KV
                </p>
                <p>
                  <span className="font-medium">Propeller:</span> 1045 Carbon
                  Fiber
                </p>
                <p>
                  <span className="font-medium">Weight:</span> 120g (with
                  accessories)
                </p>
                <p>
                  <span className="font-medium">Price:</span> ₹3,499
                </p>
              </div>

              {/* Button */}
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-900 transition text-sm w-full">
                🔍 View More Details
              </button>
            </div>
          </div>

          {/*  */}
        </div>
      </section>
    </>
  );
};
export default DroneDetails;
