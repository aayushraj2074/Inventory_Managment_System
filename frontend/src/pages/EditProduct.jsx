import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: '',
    quantity: '',
    price: '',
    description: ''
  });

  // Fetch product by ID
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axiosInstance.get(`/products`);
        const product = res.data.find((p) => p._id === id);
        if (product) setFormData(product);
        else alert('Product not found');
      } catch (err) {
        alert('Failed to load product');
        console.error(err);
      }
    };
    fetchProduct();
  }, [id]);

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.put(`/products/${id}`, formData);
      alert('Product updated!');
      navigate('/products');
    } catch (err) {
      alert('Update failed');
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Edit Product</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
        <input name="sku" value={formData.sku} onChange={handleChange} placeholder="SKU" required />
        <input name="category" value={formData.category} onChange={handleChange} placeholder="Category" />
        <input name="quantity" type="number" value={formData.quantity} onChange={handleChange} placeholder="Quantity" required />
        <input name="price" type="number" value={formData.price} onChange={handleChange} placeholder="Price" required />
        <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description"></textarea>
        <br />
        <button type="submit">Update Product</button>
      </form>
    </div>
  );
}

export default EditProduct;
