import React, { useEffect, useState } from "react";
import axios from "axios";

const PartsList = () => {
  const [parts, setParts] = useState([]);

  const fetchParts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/parts"); // update URL if needed
      setParts(res.data);
    } catch (error) {
      console.error("Error fetching parts:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this part?")) {
      try {
        await axios.delete(`http://localhost:5000/api/parts/${id}`);
        fetchParts(); // Refresh after delete
      } catch (error) {
        console.error("Error deleting part:", error);
      }
    }
  };

  useEffect(() => {
    fetchParts();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Parts Catalog</h1>

      <div className="mb-4">
        <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Add Product
        </button>
      </div>

      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Part #</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part) => (
              <tr key={part._id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">{part.partName}</td>
                <td className="px-4 py-2">{part.partNumber}</td>
                <td className="px-4 py-2">{part.category}</td>
                <td className="px-4 py-2">₹{part.price}</td>
                <td className="px-4 py-2">{part.stock}</td>
                <td className="px-4 py-2 space-x-2">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(part._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {parts.length === 0 && (
              <tr>
                <td colSpan="6" className="px-4 py-6 text-center text-gray-500">
                  No parts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PartsList;
