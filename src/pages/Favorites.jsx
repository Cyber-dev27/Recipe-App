import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFavorite } from '../store/favoritesSlice';
import RecipeCard from '../components/RecipeCard';
import { Link } from 'react-router-dom';
import './Favorites.css';

export default function Favorites() {
  const { items } = useSelector(s => s.favorites);
  const dispatch = useDispatch();

  return (
    <main className="favorites-page container">
      <div className="favorites-page__header fade-in">
        <div>
          <h1 className="favorites-page__title">Saved Recipes</h1>
          <p className="favorites-page__sub">Your personal culinary collection</p>
        </div>
        {items.length > 0 && (
          <span className="favorites-count">{items.length} recipe{items.length !== 1 ? 's' : ''} saved</span>
        )}
      </div>

      {items.length === 0 ? (
        <div className="favorites-empty fade-in">
          <div className="favorites-empty__icon">💔</div>
          <h2>No saved recipes yet</h2>
          <p>Tap the heart icon on any recipe to save it here for quick access.</p>
          <Link to="/categories" className="favorites-empty__cta">
            <span className="material-icons">explore</span> Explore Recipes
          </Link>
        </div>
      ) : (
        <div className="grid grid--4 fade-in">
          {items.map(meal => (
            <RecipeCard key={meal.idMeal} meal={meal} size="sm" />
          ))}
        </div>
      )}
    </main>
  );
}
