import React from "react";

const automotivePartsData = [
   {
    name: "Car Battery 12V",
    type: "Battery",
    manufacturer: "Exide",
    compatibility: "Universal",
    price: 4500,
    image: "https://media.istockphoto.com/id/1283735807/photo/car-battery-on-a-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=QZ7utBIKF5Y6_MfAW_7g131lfYLZ3qu7NNZchFBrTCc=",
  },
  {
    name: "LED Headlight",
    type: "Lighting",
    manufacturer: "Philips",
    compatibility: "Sedan, SUV",
    price: 1800,
    image: "https://media.istockphoto.com/id/450924473/photo/led-headlight.webp?a=1&b=1&s=612x612&w=0&k=20&c=CvPTRwUsXKjc_lrMxn-NWXwYdapgD7tmc2mw3ZXSFKA=",
  },
   
  {
    name: "Brake Pad Set",
    type: "Braking",
    manufacturer: "Bosch",
    compatibility: "Hatchback, SUV",
    price: 2200,
    image: "https://media.istockphoto.com/id/183260268/photo/full-set-brake-discs-and-pads.webp?a=1&b=1&s=612x612&w=0&k=20&c=dsMiaztfqIgefzJbSdIgbY1Pa1Yze1Ktk2ZAuTYtqVY=",
  },
  {
    name: "Bike Battery",
    type: "Electrical",
    manufacturer: "Amaron",
    compatibility: "SUV, Truck",
    price: 5200,
    image: "https://media.istockphoto.com/id/472230158/photo/red-motorcycle.webp?a=1&b=1&s=612x612&w=0&k=20&c=Fdagk2GX2XZjTIxPeHH_XlEqjbDZ9kNUq2vXQkywNzg=",
  },
  {
    name: "Oil Filter",
    type: "Engine",
    manufacturer: "MANN+HUMMEL",
    compatibility: "Sedan, Hatchback",
    price: 350,
    image: "https://images.unsplash.com/photo-1580707112062-3a4924bf6627?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fE9pbCUyMEZpbHRlcnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Spark Plug",
    type: "Ignition",
    manufacturer: "NGK",
    compatibility: "SUV, Sedan",
    price: 400,
    image: "https://plus.unsplash.com/premium_photo-1664007549602-8bbc7a8ec530?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U3BhcmslMjBQbHVnfGVufDB8fDB8fHww",
  },
  {
    name: "Car Battery",
    type: "Electrical",
    manufacturer: "Amaron",
    compatibility: "SUV, Truck",
    price: 5200,
    image: "https://media.istockphoto.com/id/2184690041/photo/mechanic-measuring-car-battery-voltage-with-digital-multimeter.webp?a=1&b=1&s=612x612&w=0&k=20&c=ypYjOdJ3RSf5_4hfkJS144bnS77SEw2gnaqrJDgAeQk=",
  },
  {
    name: "Air Filter",
    type: "Engine",
    manufacturer: "Bosch",
    compatibility: "Sedan, Hatchback",
    price: 300,
    image: "https://images.unsplash.com/photo-1627828984312-0edb069fa988?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fEFpciUyMEZpbHRlcnxlbnwwfHwwfHx8MA%3D%3D",
  },
//   {
//     name: "Alloy Wheel",
//     type: "Wheels",
//     manufacturer: "NeoWheels",
//     compatibility: "SUV, Sedan",
//     price: 7200,
//     image: "https://media.istockphoto.com/id/467709249/photo/car-wheel.webp?b=1&s=612x612&w=0&k=20&c=-xUFwEtk9ZdWy1-ZJfg7PlRDuJ32XrJKOBnAaEEx8pk=",
//   },
//   {
//     name: "Radiator",
//     type: "Cooling",
//     manufacturer: "Valeo",
//     compatibility: "SUV, Truck",
//     price: 3800,
//     image: "https://media.istockphoto.com/id/1497321283/photo/car-radiator-on-a-white-background.webp?b=1&s=612x612&w=0&k=20&c=Qfy7BBr1oYV-x_-5u7sjOECKlTYxKh-QJAfmR_4Y3RE=",
//   },
 
//   {
//     name: "Fuel Pump",
//     type: "Fuel System",
//     manufacturer: "Delphi",
//     compatibility: "SUV, Sedan",
//     price: 3100,
//     image: "https://media.istockphoto.com/id/1314564265/photo/car-fuel-pump-part.webp?b=1&s=612x612&w=0&k=20&c=3H_FbSmoNLMys9kJKcwzUqU0qECTrmE7AGZJZMsDSpA=",
//   }
];
// export default automotivePartsData;

const AutomativeDetails = () => {
  return (
    <>
      <section id="shop" className="py-20 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">Automotive Parts</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {automotivePartsData.map((part, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm w-full hover:shadow-lg hover:scale-105 transition duration-300 border border-gray-200"
            >
              <img
                src={part.image}
                alt={part.name}
                className="w-full h-30 object-cover"
              />
              <div className="p-6 space-y-3 text-left">
                <h3 className="text-xl font-semibold text-gray-800">
                  {part.name}
                </h3>
                <div className="space-y-1 text-sm text-gray-700">
                  <p>
                    <span className="font-medium">Type:</span> {part.type}
                  </p>
                  <p>
                    <span className="font-medium">Manufacturer:</span>{" "}
                    {part.manufacturer}
                  </p>
                  <p>
                    <span className="font-medium">Compatibility:</span>{" "}
                    {part.compatibility}
                  </p>
                  <p>
                    <span className="font-medium">Price:</span> ₹{part.price}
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

export default AutomativeDetails;
