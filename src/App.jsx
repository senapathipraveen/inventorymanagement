// src/App.jsx
import React, { useEffect, useState } from "react";
import AuthScreen from "./components/AuthScreen";
import ProductForm from "./components/ProductForm";
import ProductList from "./pages/ProductList";
import { getProducts } from "./api/api";
import "./App.css";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (isLoggedIn) loadProducts();
  }, [isLoggedIn]);

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const onAdd = (newProduct) => setProducts([...products, newProduct]);
  const onDelete = (id) =>
    setProducts(products.filter((p) => p.id !== id));
  const onUpdate = (id, updated) =>
    setProducts(products.map((p) => (p.id === id ? updated : p)));

  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  if (!isLoggedIn)
    return <AuthScreen onLogin={() => setIsLoggedIn(true)} />;

  const totalItems = products.reduce(
    (sum, p) => sum + (p.quantity || 0),
    0
  );
  const totalValue = products.reduce(
    (sum, p) => sum + (p.price || 0) * (p.quantity || 0),
    0
  );

  return (
    <div className="app-root">
      <header className="app-header">
        <div>
          <h1 className="app-title">Inventory Dashboard</h1>
          <p className="app-subtitle">
            Overview of your products and stock levels
          </p>
        </div>
        <button className="btn-ghost" onClick={logout}>
          Logout
        </button>
      </header>

      <main className="app-layout">
        {/* Left side: quick stats + add form */}
        <section className="left-column">
          <div className="card stats-card">
            <h2 className="card-title">Summary</h2>
            <div className="stats-grid">
              <div className="stat-box">
                <span className="stat-label">Products</span>
                <span className="stat-value">{products.length}</span>
              </div>
              <div className="stat-box">
                <span className="stat-label">Total Items</span>
                <span className="stat-value">{totalItems}</span>
              </div>
              <div className="stat-box">
                <span className="stat-label">Inventory Value</span>
                <span className="stat-value">₹{totalValue}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="card-title">Add Product</h2>
            <ProductForm onAdd={onAdd} />
          </div>
        </section>

        {/* Right side: table */}
        <section className="card table-card">
          <h2 className="card-title">Products</h2>
          <ProductList
            products={products}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        </section>
      </main>
    </div>
  );
}
