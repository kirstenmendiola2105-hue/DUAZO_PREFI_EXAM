import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function ProductDetails({products, onChangeQty, onRemoveFromCart}){
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  if(!product) return <div className="container">Product not found. <Link to="/">Back</Link></div>;
  const subtotal = (product.price * product.quantity).toFixed(2);
  return (
    <div className="container">
      <div className="header"><h1>{product.name}</h1><Link className="small" to="/">Back to shop</Link></div>
      <div style={{display:'flex', gap:20, flexWrap:'wrap'}}>
        <img src={product.image} alt={product.name} style={{width:420, height:320, objectFit:'cover', borderRadius:8}} />
        <div style={{flex:1, minWidth:260}}>
          <div className="small">Category: {product.category}</div>
          <div className="price">${product.price.toFixed(2)}</div>
          <div className="small">Rating: {product.rating} ★</div>
          <div style={{marginTop:8}}>{product.description}</div>
          <div className="small" style={{marginTop:8}}>Specs: {product.specs}</div>
          <div style={{marginTop:12}}>
            <div className="small">Quantity in stock: {product.quantity} {product.quantity < 5 && <span className="badge-low">Low Stock</span>}</div>
            <div style={{marginTop:10}} className="qty-controls">
              <button className="ghost" onClick={() => onChangeQty(product.id, -1)}>-</button>
              <button className="ghost" onClick={() => onChangeQty(product.id, 1)}>+</button>
              <button className="ghost" onClick={() => onRemoveFromCart(product.id)} style={{marginLeft:12}}>Remove from cart</button>
            </div>
            <div style={{marginTop:12}} className="small">Subtotal (price × qty): ${subtotal}</div>
          </div>
        </div>
      </div>
    </div>
  )
}