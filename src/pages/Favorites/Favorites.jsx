// pages/Favorites/Favorites.jsx
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FavoritesContext } from '../../contexts/FavoritesContext';
import RecipeCard from '../../components/RecipeCard/RecipeCard';
import './Favorites.css';

const Favorites = () => {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="container mt-4 favorites">
      <Link to="/" className="btn btn-secondary mb-3">
        &larr; Back to Recipes
      </Link>
      
      <h1 className="cursive-font">Filipino Recipes</h1>
      
      {favorites.length > 0 ? (
        <div className="row">
          {favorites.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center">
          <p>You haven't added any favorites yet.</p>
          <Link to="/" className="btn btn-primary">
            Browse Recipes
          </Link>
        </div>
      )}
    </div>
  );
};

export default Favorites;