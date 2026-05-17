import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/favoritesSlice';
import './RecipeCard.css';

export default function RecipeCard({ meal, size = 'md' }) {
  const dispatch = useDispatch();
  const favorites = useSelector(s => s.favorites.items);
  const isFav = favorites.some(f => f.idMeal === meal.idMeal);

  const handleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleFavorite({ idMeal: meal.idMeal, strMeal: meal.strMeal, strMealThumb: meal.strMealThumb, strCategory: meal.strCategory }));
  };

  return (
    <Link to={`/recipe/${meal.idMeal}`} className={`recipe-card recipe-card--${size}`}>
      <div className="recipe-card__img-wrap">
        <img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" />
        <button
          className={`recipe-card__fav-btn${isFav ? ' active' : ''}`}
          onClick={handleFav}
          aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
        >
          <span className="material-icons">{isFav ? 'favorite' : 'favorite_border'}</span>
        </button>
        {meal.strCategory && (
          <span className="recipe-card__tag">{meal.strCategory}</span>
        )}
      </div>
      <div className="recipe-card__body">
        <h3 className="recipe-card__title">{meal.strMeal}</h3>
        <div className="recipe-card__meta">
          {meal.strArea && <span className="recipe-card__area">{meal.strArea}</span>}
          <span className="recipe-card__time">
            <span className="material-icons">schedule</span>
            {meal.cookTime || '30 min'}
          </span>
        </div>
      </div>
    </Link>
  );
}
