// src/contexts/FavoritesProvider.jsx
import { useState } from 'react';
import { FavoritesContext } from './FavoritesContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useLocalStorage('favorites', []);

  const addFavorite = (recipe) => {
    // Check if recipe is already in favorites
    if (!favorites.some(fav => fav.id === recipe.id)) {
      setFavorites((prevFavorites) => [...prevFavorites, recipe]);
    }
  };

  const removeFavorite = (recipeId) => {
    setFavorites((prevFavorites) => 
      prevFavorites.filter(recipe => recipe.id !== recipeId)
    );
  };

  const isFavorite = (recipeId) => {
    return favorites.some(recipe => recipe.id === recipeId);
  };

  return (
    <FavoritesContext.Provider value={{
      favorites,
      addFavorite,
      removeFavorite,
      isFavorite,
      favoritesCount: favorites.length
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};