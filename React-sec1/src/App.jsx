import ProductList from "./components/ProductList";
import Products from "./products";
import React from "react";

export default function App() {
  return (
    <div className="p-15 space-y-5">
      <h1 className="text-2xl font-bold">Products list</h1>
      <ProductList productsend={Products} />
    </div>
  );
}
