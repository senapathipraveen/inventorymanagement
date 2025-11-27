import React, { useState } from "react";
import "./UpdateProductModal.css";

export default function UpdateProductModal({ product, onClose, onSave }) {
  const [edited, setEdited] = useState({
    name: product.name,
    price: product.price,
    quantity: product.quantity,
  });

  const handleChange = (field, value) => {
    setEdited({ ...edited, [field]: value });
  };

  const handleSubmit = () => {
    onSave(edited);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box animate-pop">
        <h2 className="modal-title">Edit Product</h2>

        <div className="modal-field">
          <label>Name</label>
          <input
            className="modal-input"
            value={edited.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
        </div>

        <div className="modal-field">
          <label>Price</label>
          <input
            className="modal-input"
            type="number"
            value={edited.price}
            onChange={(e) => handleChange("price", Number(e.target.value))}
          />
        </div>

        <div className="modal-field">
          <label>Quantity</label>
          <input
            className="modal-input"
            type="number"
            value={edited.quantity}
            onChange={(e) => handleChange("quantity", Number(e.target.value))}
          />
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-save" onClick={handleSubmit}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
