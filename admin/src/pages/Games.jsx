import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { createGame, getGames } from '../api/games';
import { uploadImage } from '../api/upload';
import './Pages.css';

const Games = () => {
  const [games, setGames] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'XO',
    image: ''
  });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchGames();
  }, []);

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
      await createGame(formData);
      toast.success('Game created successfully');
      setFormData({ name: '', type: 'XO', image: '' });
      setShowForm(false);
      fetchGames();
    } catch (error) {
      toast.error('Failed to create game');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Games Management</h2>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="btn-primary"
        >
          {showForm ? 'Cancel' : 'Add Game'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <form onSubmit={handleSubmit} className="form">
            <input
              type="text"
              placeholder="Game Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="form-input"
              required
            />
            <select
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              className="form-input"
            >
              <option value="XO">XO Game</option>
              <option value="FIND_NUMBER">Find Number</option>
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
            <button type="submit" className="btn-primary">Create Game</button>
          </form>
        </div>
      )}

      <div className="cards-grid">
        {games.map((game) => (
          <div key={game.id} className="card">
            {game.image && <img src={game.image} alt={game.name} className="card-image" />}
            <div className="card-content">
              <h3 className="card-title">{game.name}</h3>
              <p className="card-text">Type: {game.type}</p>
              <p className="card-text">Products: {game.products?.length || 0}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Games;