import React from "react";

function MemeCard({ meme }) {
  return (
    <div
      className="
        bg-white rounded-xl border border-gray-200 p-4 w-64
        shadow-md hover:shadow-xl transition-all duration-300
      "
    >
      <img
        src={meme.url}
        alt={meme.name}
        className="w-full h-60 object-cover rounded-lg"
      />
      <h3 className="text-center mt-4 font-semibold text-gray-800">
        {meme.name}
      </h3>
    </div>
  );
}

export default MemeCard;
