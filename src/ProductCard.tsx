import React from "react";
import type { Product } from "./types";
import "./ProductCar.css";

interface ProductCardProps {
  product: Product;
  onDelete: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onDelete }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "8px",
        background: "#f9f9f9",
      }}
    >
      <h3>{product.title}</h3>
      <p>{product.price} ua</p>
      <p>Category: {product.category}</p>
      <button
        style={{
          background: "red",
          color: "white",
          padding: "5px 10px",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
        onClick={() => onDelete(product.id)}
      >
        Deleted
      </button>
    </div>
  );
};

export default ProductCard;
