import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({product, onAddToCart, onChangeQty}){
  const subtotal = (product.price * product.quantity).toFixed(2);
  const low = product.quantity < 5;
  return (
    <div className={`card ${low ? 'low-stock' : ''}`}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <div className="small">Category: {product.category}</div>
      <div className="price">${product.price.toFixed(2)}</div>
      <div className="small">Qty: {product.quantity} {low && <span className="badge-low">Low Stock</span>}</div>
      <div className="small">Subtotal: ${subtotal}</div>
      <div className="qty-controls">
        <button className="ghost" disabled={product.quantity === 0} onClick={() => onChangeQty(product.id, -1)}>-</button>
        <button className="ghost" onClick={() => onChangeQty(product.id, 1)}>+</button>
        <button className="primary" onClick={() => onAddToCart(product.id)}>Add to Cart</button>
      </div>
      <div style={{marginTop:8, display:'flex', justifyContent:'space-between'}}>
        <Link className="small" to={'/product/' + product.id}>View</Link>
        <Link className="small" to={'/edit/' + product.id}>Edit</Link>
      </div>
    </div>
  )
}