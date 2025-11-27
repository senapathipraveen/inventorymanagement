 import React, { useState } from "react";
import { deleteProduct, updateProduct } from "../api/api";
import UpdateProductModal from "./UpdateProductModal.jsx";



import "./ProductList.css";

export default function ProductList({ products, onDelete, onUpdate }) {
  const [editingProduct, setEditingProduct] = useState(null);

  const handleDelete = async (id) => {
    await deleteProduct(id);
    onDelete(id);
  };

  // called when user clicks Save in modal
  const handleSave = async (updatedData) => {
  try {
    const updatedProduct = await updateProduct(editingProduct.id, updatedData);

    console.log("Updated product:", updatedProduct);

    onUpdate(editingProduct.id, updatedProduct);  // FIXED
    setEditingProduct(null);                     // close modal
  } catch (e) {
    console.error("Error updating:", e);
    alert("Update failed");
  }
};


  if (!products.length) {
    return <p className="empty-text">No products yet. Add one to get started.</p>;
  }

  return (
    <div className="table-wrapper">
      {editingProduct && (
        <UpdateProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleSave}
        />
      )}

      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price (₹)</th>
            <th>Quantity</th>
            <th>Total (₹)</th>
            <th style={{ textAlign: "right" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.quantity}</td>
              <td>{(p.price || 0) * (p.quantity || 0)}</td>
              <td className="actions-cell">
                <button
                  className="btn-small secondary"
                  onClick={() => setEditingProduct(p)}
                >
                  Update
                </button>
                <button
                  className="btn-small danger"
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
