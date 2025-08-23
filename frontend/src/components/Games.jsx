import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { getAvailableProducts, registerForProduct, getPlayerRegistrations } from '../api/gameplay';
import FindNumberGame from './FindNumberGame';
import './Games.css';

const Games = () => {
  const [availableProducts, setAvailableProducts] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [currentGame, setCurrentGame] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [products, regs] = await Promise.all([
        getAvailableProducts(),
        getPlayerRegistrations()
      ]);
      
      if (Array.isArray(products)) setAvailableProducts(products);
      if (Array.isArray(regs)) setRegistrations(regs);
    } catch (error) {
      toast.error('Failed to fetch data');
    }
  };

  const handleRegister = async (productId) => {
    try {
      const result = await registerForProduct(productId);
      if (result.id) {
        toast.success('Registered successfully!');
        fetchData();
      } else {
        toast.error(result.error || 'Registration failed');
      }
    } catch (error) {
      toast.error('Registration failed');
    }
  };

  const handlePlayGame = (product) => {
    if (product.game.type === 'FIND_NUMBER') {
      setCurrentGame(product);
    } else {
      toast.success('Game not available yet');
    }
  };

  const handleGameEnd = () => {
    setCurrentGame(null);
    fetchData();
  };

  const isRegistered = (productId) => {
    return registrations.some(reg => reg.productId === productId);
  };

  const canPlay = (product) => {
    const now = new Date();
    return now >= new Date(product.gameStart) && now <= new Date(product.gameEnd);
  };

  if (currentGame) {
    return <FindNumberGame product={currentGame} onGameEnd={handleGameEnd} />;
  }

  return (
    <div className="games-container">
      <h2 className="games-title">Available Games</h2>
      
      <div className="games-grid">
        {availableProducts.map((product) => (
          <div key={product.id} className="game-card">
            {product.image && (
              <img src={product.image} alt={product.game.name} className="game-image" />
            )}
            <div className="game-content">
              <h3 className="game-name">{product.game.name}</h3>
              <p className="game-type">Type: {product.game.type}</p>
              <p className="game-dates">
                Register: {new Date(product.registerStart).toLocaleDateString()} - {new Date(product.registerEnd).toLocaleDateString()}
              </p>
              <p className="game-dates">
                Play: {new Date(product.gameStart).toLocaleDateString()} - {new Date(product.gameEnd).toLocaleDateString()}
              </p>
              
              <div className="game-actions">
                {!isRegistered(product.id) ? (
                  <button 
                    onClick={() => handleRegister(product.id)}
                    className="btn-register"
                  >
                    Register
                  </button>
                ) : canPlay(product) ? (
                  <button 
                    onClick={() => handlePlayGame(product)}
                    className="btn-play"
                  >
                    Play Game
                  </button>
                ) : (
                  <span className="status-registered">Registered</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="registrations-section">
        <h3>My Registrations</h3>
        <div className="registrations-list">
          {registrations.map((reg) => (
            <div key={reg.id} className="registration-item">
              <span>{reg.product.game.name}</span>
              {canPlay(reg.product) && (
                <button 
                  onClick={() => handlePlayGame(reg.product)}
                  className="btn-play-small"
                >
                  Play
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Games;