import React, { useState } from "react";
import ProductCard from "./components/ProductCard";
import { defaultProducts } from "./data";

// 🪴 ProductList Component
function ProductList({ products, onChangeQty, onAddToCart }) {
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onChangeQty={onChangeQty}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

// 🛒 Cart Component
function Cart({ products, setProducts }) {
  const items = products.filter((p) => p.quantity > 0);
  const total = items
    .reduce((s, p) => s + p.price * p.quantity, 0)
    .toFixed(2);

  function removeOne(id) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(0, p.quantity - 1) } : p
      )
    );
  }

  function addOne(id) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity + 1 } : p
      )
    );
  }

  return (
    <div className="cart">
      <h2>🧺 Cart</h2>
      {items.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {item.name} — {item.quantity} × ${item.price.toFixed(2)}
              <div>
                <button onClick={() => removeOne(item.id)}>-</button>
                <button onClick={() => addOne(item.id)}>+</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <h3>Total: ${total}</h3>
    </div>
  );
}

// 💜 Main App Component
export default function App() {
  const [products, setProducts] = useState(defaultProducts);

  // compute total summary
  const totalValue = products
    .reduce((sum, p) => sum + p.price * p.quantity, 0)
    .toFixed(2);

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="logo">☕</div>
          <h1 className="title">Duazo Café Product Management</h1>
        </div>
      </header>

      {/* Product List Section */}
      <ProductList
        products={products}
        onChangeQty={(id, delta) =>
          setProducts((prev) =>
            prev.map((p) =>
              p.id === id
                ? { ...p, quantity: Math.max(0, p.quantity + delta) }
                : p
            )
          )
        }
        onAddToCart={(id) => console.log("Added to cart:", id)}
      />

      {/* Cart Section */}
      <Cart products={products} setProducts={setProducts} />

      {/* Summary */}
      <div className="summary">
        <strong>Total Value:</strong> ${totalValue}
      </div>
    </div>
  );
}
