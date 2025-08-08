import React, { use, useState } from "react";
import Shop from "../pages/Shop";
import DroneDetails from "../pages/DroneDetails";
import AutomativeDetails from "../pages/AutomativeDetails";

import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [showDrons, setShowDrons] = useState(false);
  const [showAutomative, setShowAutomative] = useState(false);

  const navigate = useNavigate()

  const handleClick = () => {
    navigate("/drone-details");
    // setShowDrons(true);
  };
  const handleAutomativeClick = () => {
    navigate("/automative-details");
    // setShowAutomative(true);
  }

  return (
    <>
      <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
        <div className="font-bold text-3xl font-bold text-red-600">
          🌐 Aments
        </div>
        {/* <div className="text-2xl font-bold text-red-600">Aments</div> */}
        <ul className="flex gap-6 text-lg font-medium text-gray-700">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#shop">Shop</a>
          </li>
          <li>
            <a href="blog">Blog</a>
          </li>
          <li>
            <a href="#">Pages</a>
          </li>
          <li>
            <a href="#">About Us</a>
          </li>
          <li>
            <a href="#">Contact Us</a>
          </li>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{" "}
          {/* Non-breaking space for spacing */}
          <li>
            <button
              onClick={() => (window.location.href = "/register")}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded"
            >
              Register
            </button>
          </li>
          <li>
            <button
              onClick={() => (window.location.href = "/login")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
            >
              Login
            </button>
          </li>
        </ul>
      </nav>

      <div className="bg-gray-100 py-12 px-6 flex flex-col md:flex-row items-center">
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-xl text-gray-500">World Best Quality</h2>
          <h1 className="text-4xl font-bold text-black mb-4">New Car Parts</h1>
          <p className="text-gray-600 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do.
          </p>
          <button className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700">
            Shopping Now
          </button>
        </div>
        <div className="flex-1">
          {/* <img src="https://i.pinimg.com/736x/e2/57/60/e2576063afabc8c57aaaf4ca861e48c8.jpg" height={50} alt="Car Part" className="w-full" /> */}
          <img
            src="https://i.pinimg.com/736x/e2/57/60/e2576063afabc8c57aaaf4ca861e48c8.jpg"
            alt="Car Part"
            className="w-[700px] h-[350px] object-cover rounded"
          />
        </div>
      </div>

      <div className="bg-gray-100 py-12 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">New Car Parts</h1>
        <p className="text-gray-600 mb-6">World Best Quality</p>
        <button className="bg-red-600 text-white py-2 px-6 rounded hover:bg-red-700">
          Shopping Now
        </button>
      </div>

      {/* shopping card */}

      <section id="shop" className="py-20 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">Famous Shop</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
          
          {/* {/* Repeat more cards as needed * */}
          
          {/* start drone */}
          {!showDrons ? (
            <div
              className="relative bg-gray-100 p-4 rounded-xl aspect-square overflow-hidden shadow hover:shadow-lg hover:scale-105 transition "
              onClick={handleClick}
            >
              <img
                src="https://media.istockphoto.com/id/586731670/photo/aerial-photography-by-drone-motion-in-the-air-in-motion.webp?a=1&b=1&s=612x612&w=0&k=20&c=pJFdbcEYtWE7dYIHob5v9-WH6MDp7heqo300Dc4nRq8="
                alt="Tools"
                className="w-full h-full object-cover rounded"
              />

              {/* Overlay Text */}
              <div className="absolute inset-0 z-5 flex items-center justify-center  bg-opacity-20">
                <h2 className="text-white text-2xl font-bold">Drone</h2>
              </div>
            </div>
          ) : (
            <DroneDetails onBack={() => setShowDrons(false)} />
          )}

          {/* end drode part */}

          {/* start betteries parts */}

          <div className="relative bg-gray-100 p-4 rounded-xl aspect-square overflow-hidden shadow hover:shadow-lg hover:scale-105 transition ">
            <img
              src="https://images.unsplash.com/photo-1566338185634-34b06abe5298?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHBhcnRzJTIwb2YlMjBCYXR0ZXJpZXN8ZW58MHx8MHx8fDA%3D"
              alt="Tools"
              className="w-full h-full object-cover rounded"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 z-5 flex items-center justify-center  bg-opacity-20">
              <h2 className="text-white text-2xl font-bold">Batteries</h2>
            </div>
          </div>
          {/* end betteries parts */}

          {/* start tools parts */}

          <div className="relative bg-gray-100 p-4 rounded-xl aspect-square overflow-hidden shadow hover:shadow-lg hover:scale-105 transition ">
            <img
              src="https://plus.unsplash.com/premium_photo-1677612031010-5424f4ea90ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c3RlZWx8ZW58MHx8MHx8fDA%3D"
              alt="Tools"
              className="w-full h-full object-cover rounded"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 z-5 flex items-center justify-center  bg-opacity-20">
              <h2 className="text-white text-2xl font-bold">Tools</h2>
            </div>
          </div>
          {/* end tools parts */}

          {/* start Speaker parts */}

          <div className="relative bg-gray-100 p-4 rounded-xl aspect-square overflow-hidden shadow hover:shadow-lg hover:scale-105 transition ">
            <img
              src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHNwZWFrZXJ8ZW58MHx8MHx8fDA%3D"
              alt="Tools"
              className="w-full h-full object-cover rounded"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 z-5 flex items-center justify-center  bg-opacity-20">
              <h2 className="text-white text-2xl font-bold">Speaker</h2>
            </div>
          </div>
          {/* end Speaker parts */}

          {/* start engineering parts */}

          <div className="relative bg-gray-100 p-4 rounded-xl aspect-square overflow-hidden shadow hover:shadow-lg hover:scale-105 transition ">
            <img
              src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZW5naW5lZXJpbmd8ZW58MHx8MHx8fDA%3D"
              alt="Tools"
              className="w-full h-full object-cover rounded"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 z-5 flex items-center justify-center  bg-opacity-20">
              <h2 className="text-white text-2xl font-bold">Engineering</h2>
            </div>
          </div>
          {/* end engineering parts */}

          {/* start electronic parts */}

          <div className="relative bg-gray-100 p-4 rounded-xl aspect-square overflow-hidden shadow hover:shadow-lg hover:scale-105 transition ">
            <img
              src="https://images.unsplash.com/photo-1716436329478-e4261139e1ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fGVsZWN0cm9uaWMlMjBwYXJ0c3xlbnwwfHwwfHx8MA%3D%3D"
              alt="Tools"
              className="w-full h-full object-cover rounded"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 z-5 flex items-center justify-center  bg-opacity-20">
              <h2 className="text-white text-2xl font-bold">Electronic</h2>
            </div>
          </div>
          {/* end electronic parts */}

          {/* start machinery parts */}

          <div className="relative bg-gray-100 p-4 rounded-xl aspect-square overflow-hidden shadow hover:shadow-lg hover:scale-105 transition ">
            <img
              src="https://images.unsplash.com/photo-1633281256183-c0f106f70d76?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODd8fG1hY2hpbmVyeSUyMHBhcnRzfGVufDB8fDB8fHww"
              alt="Tools"
              className="w-full h-full object-cover rounded"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 z-5 flex items-center justify-center  bg-opacity-20">
              <h2 className="text-white text-2xl font-bold">Machinery</h2>
            </div>
          </div>
          {/* end machinery parts */}

          {/* start automotive parts */}
           {!showAutomative ?(
           
          <div onClick={handleAutomativeClick} className="relative bg-gray-100 p-4 rounded-xl aspect-square overflow-hidden shadow hover:shadow-lg hover:scale-105 transition ">
            <img
              src="https://images.unsplash.com/photo-1676288176672-0ed5d526a6c7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGF1dG9tb3RpdmV8ZW58MHx8MHx8fDA%3D"
              alt="Tools"
              className="w-full h-full object-cover rounded"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 z-5 flex items-center justify-center  bg-opacity-20">
              <h2 className="text-white text-2xl font-bold">Automotive</h2>
            </div>
          </div>
          ):(
            <AutomativeDetails onBack={() => setShowAutomative(false)} />
          )}
          {/* end automotive parts */}
        </div>
      </section>

      {/* end shopping card */}

      {/* <section id="shop" className="py-20 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">Famous Shop</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {shopItems.map((item, index) => (
            <div
              key={index}
              className="bg-gray-100 p-4 rounded-xl shadow hover:shadow-lg hover:scale-105 transition"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-40 object-cover rounded"
              />
              <p className="mt-2 text-center font-medium">{item.title}</p>
            </div>
          ))}
        </div>
      </section> */}

      {/* <div>    
     <section className="py-10 px-4">
      <h2 className="text-2xl font-bold text-center mb-6">Popular Categories</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {parts.map((part, i) => (
          <div key={i} className="border p-4 text-center">
            <div className="w-16 h-16 mx-auto bg-gray-300 rounded-full mb-2"></div>
            <h3 className="font-semibold">{part.title}</h3>
            <p className="text-sm text-gray-500">{part.count}</p>
          </div>
        ))}
      </div>
    </section>
    </div> */}
    </>
  );
};

export default Navbar;
