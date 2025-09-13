import React from "react";
import UserCard from "./UserCard";
export default (props) => {
  return (
    <>
      <h1 className="font-bold text-xl">Users List</h1>
      {props.users.map((user, index) => (
        <UserCard
          key={index}
          name={user.name}
          age={user.age}
          location={user.location}
        />
      ))}
    </>
  );
};
