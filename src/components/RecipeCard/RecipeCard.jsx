// components/RecipeCard/RecipeCard.jsx
import { Link } from 'react-router-dom';
import './RecipeCard.css';

const RecipeCard = ({ recipe }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 recipe-card">
        <img
          src={recipe.image}
          className="card-img-top"
          alt={recipe.name}
        />
        <div className="card-body">
          <h5 className="card-title">{recipe.name}</h5>
          <p className="card-text">{recipe.description}</p>
          <div className="d-flex justify-content-between align-items-center">
            <span className="badge bg-info">{recipe.category}</span>
          </div>
        </div>
        <div className="card-footer">
          <Link to={`/recipe/${recipe.id}`} className="btn btn-primary btn-sm">
            View Recipe
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
