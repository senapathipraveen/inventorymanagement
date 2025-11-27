// src/components/ProductForm.jsx
import React, { useState } from "react";
import { addProduct } from "../api/api";
import "./ProductForm.css";

export default function ProductForm({ onAdd }) {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    quantity: ""
  });

  const handleChange = (field, value) => {
    setProduct({ ...product, [field]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!product.name || !product.price || !product.quantity) {
      alert("Please fill all fields");
      return;
    }
    const res = await addProduct(product);
    onAdd(res.data);
    setProduct({ name: "", price: "", quantity: "" });
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Name</label>
        <input
          value={product.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Ex: iPhone 15"
        />
      </div>

      <div className="form-row">
        <label>Price</label>
        <input
          type="number"
          value={product.price}
          onChange={(e) => handleChange("price", Number(e.target.value))}
          placeholder="Ex: 79999"
        />
      </div>

      <div className="form-row">
        <label>Quantity</label>
        <input
          type="number"
          value={product.quantity}
          onChange={(e) =>
            handleChange("quantity", Number(e.target.value))
          }
          placeholder="Ex: 10"
        />
      </div>

      <button type="submit" className="btn-primary">
        + Add Product
      </button>
    </form>
  );
}
