// src/components/Header/Header.jsx
import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Add useLocation
import { FavoritesContext } from '../../contexts/FavoritesContext';
import './Header.css';

const Header = () => {
  const { favoritesCount } = useContext(FavoritesContext);
  const location = useLocation(); // Get current location

  return (
    <header className="header">
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Pinoy Recipe Finder
          </Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav" 
            aria-controls="navbarNav" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="navbar-nav ms-auto">
              <Link 
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} 
                to="/"
              >
                Home
              </Link>
              <Link 
                className={`nav-link ${location.pathname === '/favorites' ? 'active' : ''}`} 
                to="/favorites"
              >
                Favorites <span className="badge bg-secondary">{favoritesCount}</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;