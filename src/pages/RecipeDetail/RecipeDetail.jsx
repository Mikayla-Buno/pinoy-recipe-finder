// pages/RecipeDetail/RecipeDetail.jsx
import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FavoritesContext } from '../../contexts/FavoritesContext';
import recipesData from '../../data/recipes.json';
import './RecipeDetail.css';

// Load all images in src/assets
const images = import.meta.glob('../../assets/*.{png,jpg,jpeg,svg}', { eager: true });

function getImage(filename) {
  return images[`../../assets/${filename}`]?.default || filename;
}

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const { addFavorite, removeFavorite, isFavorite } = useContext(FavoritesContext);

  useEffect(() => {
    const foundRecipe = recipesData.find(r => r.id === parseInt(id));
    setRecipe(foundRecipe);
  }, [id]);

  if (!recipe) {
    return <div className="container mt-4">Recipe not found.</div>;
  }

  const favorite = isFavorite(recipe.id);

  const handleFavoriteToggle = () => {
    if (favorite) {
      removeFavorite(recipe.id);
    } else {
      addFavorite(recipe);
    }
  };

  return (
    <div className="container mt-4 recipe-detail">
      <Link to="/" className="btn btn-secondary mb-3">
        &larr; Back to Recipes
      </Link>
      
      <div className="row">
        <div className="col-md-6">
          <img
            src={getImage(recipe.image.replace('src/assets/', ''))}
            alt={recipe.name}
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-6">
          <div className="d-flex justify-content-between align-items-start">
            <h1>{recipe.name}</h1>
            <button
              className={`btn ${favorite ? 'btn-danger' : 'btn-outline-danger'}`}
              onClick={handleFavoriteToggle}
            >
              {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
          </div>
          
          <p className="text-muted">{recipe.description}</p>
          
          <div className="d-flex gap-3 mb-3">
            <span className="badge bg-info">{recipe.category}</span>
          </div>
          
          <h3>Ingredients</h3>
          <ul className="list-group mb-3">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index} className="list-group-item">{ingredient}</li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="row mt-4">
        <div className="col-12">
          <h3>Instructions</h3>
          <ol className="list-group list-group-numbered">
            {recipe.instructions.map((instruction, index) => (
              <li key={index} className="list-group-item">{instruction}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
