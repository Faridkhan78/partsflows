import React from 'react';

const DronCards = () => {
  return (
    <div className="max-w-4xl mx-auto mt-10 p-4 bg-white shadow-lg rounded-lg grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Image Section */}
      <div className="flex justify-center items-center">
        <img
          src="https://images.unsplash.com/photo-1527619617924-8386a8c5afef?q=80&w=934&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" // Replace with your product image
          alt="Jug Set"
          className="rounded-xl object-cover w-full max-w-sm"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-1">
            morryz Italian Premium 6 Pieces and 1 Water Juice Set
          </h2>
          <p className="text-green-600 text-sm font-medium mb-1">4.3★ (659 Ratings & 34 Reviews)</p>

          <div className="text-xl font-bold text-gray-800 mb-2">
            ₹725
            <span className="text-sm text-gray-500 line-through ml-2">₹2,399</span>
            <span className="text-green-600 text-sm ml-2">69% off</span>
          </div>

          <div className="space-y-1 text-sm text-gray-700">
            <p className="text-green-700 font-medium">✔ Special Price: Extra 10% off (incl. in price)</p>
            <p>🏦 5% Cashback on Flipkart Axis Bank Credit Card</p>
            <p>🏦 5% Cashback on Axis Bank Flipkart Debit Card</p>
            <p>🏦 10% off up to ₹1250 on ICICI Bank Credit Cards</p>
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

export default DronCards;
