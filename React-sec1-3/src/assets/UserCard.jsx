import React from "react";
export default (props) => {
  return (
    <div className="px-5 py-2 border rounded-lg shadow-md space-y-1 m-5">
      <h1 className="font-bold text-sm">
        <span className="font-normal ">Name : </span> {props.name}
      </h1>

      <p>{props.age}</p>
      <p>{props.location}</p>
    </div>
  );
};
