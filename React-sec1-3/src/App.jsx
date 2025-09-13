import React from "react";
import "./App.css";
import data from "../data";
import UsersList from "./assets/UsersList";

function App() {
  return (
    <div className="p-7">
      <UsersList users={data} />
    </div>
  );
}

export default App;
