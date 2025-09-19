import React from "react";

const Card = ({ title, description, image }) => {
  return (
    <div className="flex flex-col border rounded-lg p-4 m-4 items-center justify-center hover:scale-105 transition-transform duration-300 shadow-lg">
      <div className="flex justify-center items-center mb-4">
        <img
          src={image}
          alt={title}
          className="rounded w-24 h-24 object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
};

export default Card;
