import {useState} from 'react';
import axiosInstance from '../utils/axiosInstance';
import { useNavigate } from 'react-router-dom';

function AddProduct(){
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        category: '',
        quantity: '',
        price: '',
        description: ''
    });

    const handleChange=(e)=>{
        const{name , value}=e.target;
        setFormData((prev)=>({...prev,[name]:value}));
    };

    const handleSubmit = async (e)=>{
        e.preventDefault();

        try{
            const res = await axiosInstance.post('/products',formData);
            alert('Product added successfully');
            navigate('/products');
        }catch(err){
            console.error(err);
            alert(err.response?.data?.message || 'Failed to add product');
        }
    };

  return (
    <div>
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="sku" placeholder="SKU" onChange={handleChange} required />
        <input name="category" placeholder="Category" onChange={handleChange} />
        <input name="quantity" type="number" placeholder="Quantity" onChange={handleChange} required />
        <input name="price" type="number" placeholder="Price" onChange={handleChange} required />
        <textarea name="description" placeholder="Description" onChange={handleChange}></textarea>
        <br />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;