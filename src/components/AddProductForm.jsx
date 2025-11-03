import React, { useState } from 'react';
import { uuidv4 } from '../utils_uuid';

export default function AddProductForm({onAdd}){
  const [form, setForm] = useState({image:'', name:'', category:'', description:'', specs:'', rating:'', price:'', quantity:''});
  const [error, setError] = useState('');
  function handleChange(e){ const {name,value} = e.target; setForm(prev=>({...prev,[name]:value})); setError(''); }
  function simpleDataURI(text){ const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='900'><rect width='100%' height='100%' fill='#fffaf6'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='72' fill='#8b5e3c' font-family='Inter'>"+text+"</text></svg>"; return 'data:image/svg+xml;base64,' + btoa(svg); }
  function handleSubmit(e){ e.preventDefault(); const required = ['name','category','description','specs','rating','price','quantity']; for(let r of required){ if(!form[r] || form[r].toString().trim()===''){ setError('Please fill all fields.'); return; } } const newProduct = { id: uuidv4(), name: form.name, category: form.category, description: form.description, specs: form.specs, rating: parseFloat(form.rating), price: parseFloat(form.price), quantity: parseInt(form.quantity,10), image: form.image? form.image: simpleDataURI(form.name.substring(0,12)) }; onAdd(newProduct); setForm({image:'', name:'', category:'', description:'', specs:'', rating:'', price:'', quantity:''}); }
  return (
    <form className="form" onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      <div className="form-row"><label className="small">Image URL or Data URI (optional)</label><input name="image" value={form.image} onChange={handleChange} placeholder="paste image URL or leave blank" /></div>
      <div className="form-row"><label className="small">Product Name</label><input name="name" value={form.name} onChange={handleChange} /></div>
      <div className="form-row"><label className="small">Category</label><input name="category" value={form.category} onChange={handleChange} /></div>
      <div className="form-row"><label className="small">Description</label><textarea name="description" value={form.description} onChange={handleChange} rows={3} /></div>
      <div className="form-row"><label className="small">Specification</label><input name="specs" value={form.specs} onChange={handleChange} /></div>
      <div className="form-row"><label className="small">Rating (e.g., 4.5)</label><input name="rating" value={form.rating} onChange={handleChange} /></div>
      <div className="form-row"><label className="small">Price</label><input name="price" value={form.price} onChange={handleChange} /></div>
      <div className="form-row"><label className="small">Quantity</label><input name="quantity" value={form.quantity} onChange={handleChange} /></div>
      <div style={{display:'flex',gap:8}}><button type="submit" className="primary">Add Product</button></div>
    </form>
  )
}