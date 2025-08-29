// pages/Home/Home.jsx
import { useState, useEffect } from 'react';
import RecipeCard from '../../components/RecipeCard/RecipeCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import recipesData from '../../data/recipes.json';
import './Home.css';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);

  useEffect(() => {
    // Simulate API call with axios if needed
    setRecipes(recipesData);
    setFilteredRecipes(recipesData);
  }, []);

  const handleSearch = (searchTerm) => {
    if (!searchTerm.trim()) {
      setFilteredRecipes(recipes);
      return;
    }

    const filtered = recipes.filter(recipe =>
      recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredRecipes(filtered);
  };

  return (
    <div className="home container mt-4">
      <h1 className="cursive-font">Filipino Recipes</h1>
      <SearchBar onSearch={handleSearch} />
      
      {filteredRecipes.length > 0 ? (
        <div className="row">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center">
          <p>No recipes found. Try a different search term.</p>
        </div>
      )}
    </div>
  );
};

export default Home;