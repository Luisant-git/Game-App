import { useState } from 'react';
import './Navbar.css';

const Navbar = ({ isAuthenticated, onAuthAction }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuClick = (action) => {
    setIsMenuOpen(false);
    onAuthAction(action);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h2>GameHub</h2>
        </div>
        
        <button className="hamburger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          {isAuthenticated ? (
            <>
              <a href="#profile" className="navbar-item" onClick={() => handleMenuClick('profile')}>
                Profile
              </a>
              <a href="#games" className="navbar-item" onClick={() => handleMenuClick('games')}>
                Games
              </a>
              <a href="#logout" className="navbar-item" onClick={() => handleMenuClick('logout')}>
                <span style={{backgroundColor:'red',color:'white', borderRadius:'5px', padding:'8px 15px'}}>Logout</span>
              </a>
            </>
          ) : (
            <a href="#login" className="navbar-item" onClick={() => handleMenuClick('login')}>
              Login
            </a>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;