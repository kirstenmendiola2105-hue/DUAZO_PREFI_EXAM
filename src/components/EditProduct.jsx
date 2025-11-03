import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function EditProduct({products, onUpdate}){
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  const [form, setForm] = useState(product ? {...product} : {name:'',category:'',description:'',specs:'',rating:'',price:'',quantity:'',image:''});
  if(!product) return <div className="container">Product not found. <Link to="/">Back</Link></div>;
  function handleChange(e){ const {name,value} = e.target; setForm(prev=> ({...prev,[name]:value})); }
  function handleSubmit(e){ e.preventDefault(); onUpdate({...form, price: parseFloat(form.price), rating: parseFloat(form.rating), quantity: parseInt(form.quantity,10)}); navigate('/'); }
  return (
    <div className="container">
      <div className="header"><h2>Edit Product</h2><Link className="small" to="/">Back</Link></div>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row"><label className="small">Product Name</label><input name="name" value={form.name} onChange={handleChange} /></div>
        <div className="form-row"><label className="small">Category</label><input name="category" value={form.category} onChange={handleChange} /></div>
        <div className="form-row"><label className="small">Description</label><textarea name="description" value={form.description} onChange={handleChange} rows={3} /></div>
        <div className="form-row"><label className="small">Specification</label><input name="specs" value={form.specs} onChange={handleChange} /></div>
        <div className="form-row"><label className="small">Rating</label><input name="rating" value={form.rating} onChange={handleChange} /></div>
        <div className="form-row"><label className="small">Price</label><input name="price" value={form.price} onChange={handleChange} /></div>
        <div className="form-row"><label className="small">Quantity</label><input name="quantity" value={form.quantity} onChange={handleChange} /></div>
        <div className="form-row"><label className="small">Image URL/Data URI</label><input name="image" value={form.image} onChange={handleChange} /></div>
        <div style={{display:'flex',gap:8}}><button className="primary" type="submit">Save changes</button></div>
      </form>
    </div>
  )
}