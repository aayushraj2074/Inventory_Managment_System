import { useEffect, useState } from 'react';
import axiosInstance from '../utils/axiosInstance';
import { Link } from 'react-router-dom';
import './ProductList.css';
function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axiosInstance.get('/products');
        setProducts(res.data);
      } catch (err) {
        alert('Failed to fetch products');
        console.error(err);
      }
    };

    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product???')) return;

    try {
      await axiosInstance.delete(`/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      alert('Failed to delete product');
      console.error(err);
    }
  };

  // Apply search and category filter
  const filteredProducts = products
    .filter((prod) =>
      prod.name.toLowerCase().includes(search.toLowerCase()) ||
      prod.sku.toLowerCase().includes(search.toLowerCase())
    )
    .filter((prod) =>
      category ? prod.category === category : true
    );

  return (
    <div>
      <h2>Inventory</h2>

      <Link to="/add-product"><button>Add New Product ➕</button></Link>

      <br /><br />

      <input
        type="text"
        placeholder="Search by name or sku"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ marginLeft: '10px' }}>
        <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Books">Books</option>
        {/* Add more categories here */}
      </select>

      <br /><br />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>SKU</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Category</th>
            <th>Desc</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((prod) => (
            <tr key={prod._id}>
              <td>{prod.name}</td>
              <td>{prod.sku}</td>
              <td>{prod.quantity}</td>
              <td>{prod.price}</td>
              <td>{prod.category}</td>
              <td>{prod.description}</td>
              <td>
                <Link to={`/edit-product/${prod._id}`}>✏️ Edit</Link>
                <button
                  style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer', marginLeft: '10px' }}
                  onClick={() => handleDelete(prod._id)}
                >
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <br /><br />
      <Link to="/logout">
  <button style={{ marginLeft: '10px' }}>🚪 Logout</button>
</Link>

    </div>
  );
}

export default ProductList;
