import React from "react";
import ProductCard from "./ProductCard";
export default function ProductList(props) {
  return (
    <div>
      <h1 className="px-4 text-xl">Products</h1>
      {props.productsend.map((product) => (
        <ProductCard
          name={product.name}
          price={product.price}
          description={product.description}
        />
      ))}
    </div>
  );
}
