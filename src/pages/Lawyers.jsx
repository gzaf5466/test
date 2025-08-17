// src/pages/Lawyers.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import lawyers from "../data/lawyers"; // your lawyer data

export default function Lawyers() {
  const navigate = useNavigate();

  return (
    <div className="p-6 grid md:grid-cols-3 gap-6">
      {lawyers.map((lawyer) => (
        <div
          key={lawyer.id}
          className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
        >
          <img
            src={lawyer.image || "https://via.placeholder.com/150"}
            alt={lawyer.name}
            className="w-28 h-28 rounded-full mx-auto"
          />
          <h2 className="text-xl font-bold text-center mt-3">{lawyer.name}</h2>
          <p className="text-purple-600 text-center">{lawyer.category}</p>
          <button
            onClick={() => navigate(`/lawyer/${lawyer.id}`)}
            className="w-full mt-4 bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700"
          >
            Show Profile
          </button>
        </div>
      ))}
    </div>
  );
}
