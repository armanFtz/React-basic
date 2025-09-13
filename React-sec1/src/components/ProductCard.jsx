import React from "react";

export default function ProductCard(props) {
  return (
    <div className="p-6 border-2 rounded-xl space-y-3 shadow-md m-6">
      <h1 className="font-bold">
        <span className="font-medium">Product Name :</span> {props.name}
      </h1>

      <p className="text-green-500">
        <span className="font-medium">Price : </span>
        {props.price} $
      </p>

      <p className="text-gray-500">
        <span className="font-medium">Specifications : </span>
        {props.description}
      </p>
    </div>
  );
}
