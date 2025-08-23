import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { createProduct, getProducts } from '../api/products';
import { getGames } from '../api/games';
import { uploadImage } from '../api/upload';
import './Pages.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [games, setGames] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    gameId: '',
    image: '',
    registerStart: '',
    registerEnd: '',
    gameStart: '',
    gameEnd: ''
  });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchGames();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
        toast.error(data.error || 'Failed to fetch products');
      }
    } catch (error) {
      setProducts([]);
      toast.error('Failed to fetch products');
    }
  };

  const fetchGames = async () => {
    try {
      const data = await getGames();
      if (Array.isArray(data)) {
        setGames(data);
      } else {
        setGames([]);
        toast.error(data.error || 'Failed to fetch games');
      }
    } catch (error) {
      setGames([]);
      toast.error('Failed to fetch games');
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setUploading(true);
    try {
      const result = await uploadImage(file);
      if (result.path) {
        setFormData({...formData, image: result.path});
        toast.success('Image uploaded successfully');
      } else {
        toast.error(result.error || 'Upload failed');
      }
    } catch (error) {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createProduct(formData);
      toast.success('Product created successfully');
      setFormData({
        gameId: '',
        image: '',
        registerStart: '',
        registerEnd: '',
        gameStart: '',
        gameEnd: ''
      });
      setShowForm(false);
      fetchProducts();
    } catch (error) {
      toast.error('Failed to create product');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Products Management</h2>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="btn-primary"
        >
          {showForm ? 'Cancel' : 'Add Product'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <form onSubmit={handleSubmit} className="form">
            <select
              value={formData.gameId}
              onChange={(e) => setFormData({...formData, gameId: e.target.value})}
              className="form-input"
              required
            >
              <option value="">Select Game</option>
              {games.map((game) => (
                <option key={game.id} value={game.id}>{game.name}</option>
              ))}
            </select>
            <div className="upload-section">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="form-input"
              />
              {uploading && <p>Uploading...</p>}
              {formData.image && <img src={formData.image} alt="Preview" className="image-preview" />}
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Register Start</label>
                <input
                  type="datetime-local"
                  value={formData.registerStart}
                  onChange={(e) => setFormData({...formData, registerStart: e.target.value})}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label>Register End</label>
                <input
                  type="datetime-local"
                  value={formData.registerEnd}
                  onChange={(e) => setFormData({...formData, registerEnd: e.target.value})}
                  className="form-input"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Game Start</label>
                <input
                  type="datetime-local"
                  value={formData.gameStart}
                  onChange={(e) => setFormData({...formData, gameStart: e.target.value})}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label>Game End</label>
                <input
                  type="datetime-local"
                  value={formData.gameEnd}
                  onChange={(e) => setFormData({...formData, gameEnd: e.target.value})}
                  className="form-input"
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn-primary">Create Product</button>
          </form>
        </div>
      )}

      <div className="cards-grid">
        {products.map((product) => (
          <div key={product.id} className="card">
            {product.image && <img src={product.image} alt="Product" className="card-image" />}
            <div className="card-content">
              <h3 className="card-title">{product.game?.name}</h3>
              <p className="card-text">Type: {product.game?.type}</p>
              <p className="card-text">Register: {new Date(product.registerStart).toLocaleDateString()} - {new Date(product.registerEnd).toLocaleDateString()}</p>
              <p className="card-text">Game: {new Date(product.gameStart).toLocaleDateString()} - {new Date(product.gameEnd).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;