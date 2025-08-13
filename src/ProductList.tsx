import React, { useState } from "react";
import type { Product, Category } from "./types";
import ProductCard from "./ProductCard";
import "./ProductList.css";


const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, title: "Phone", price: 12000, category: "electronics" },
    { id: 2, title: "Shirt", price: 500, category: "clothes" },
  ]);

  const [title, setTitle] = useState<string>("");
  const [price, setPrice] = useState<number>(0);
  const [category, setCategory] = useState<Category>("electronics");

  const handleAddProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newProduct: Product = {
      id: Date.now(),
      title,
      price,
      category,
    };
    setProducts([...products, newProduct]);
    setTitle("");
    setPrice(0);
    setCategory("electronics");
  };

  const handleDelete = (id: number) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", padding: "20px" }}>
      <h2>Catalog</h2>

      
      <form onSubmit={handleAddProduct} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Name of product"
          value={title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setTitle(e.target.value)
          }
          required
          style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPrice(Number(e.target.value))
          }
          required
          style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
        />
        <select
          value={category}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setCategory(e.target.value as Category)
          }
          style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
        >
          <option value="electronics">Electronic</option>
          <option value="clothes">clothes</option>
          <option value="books">Books</option>
        </select>
        <button
          type="submit"
          style={{
            background: "green",
            color: "white",
            padding: "8px 12px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Add 
        </button>
      </form>

      
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onDelete={handleDelete} />
      ))}
    </div>
  );
};

export default ProductList;
