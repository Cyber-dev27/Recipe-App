import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';
import { fetchCategories, fetchByCategory } from '../store/recipesSlice';
import RecipeCard from '../components/RecipeCard';
import './Categories.css';

const QUICK_TIMES = ['15 min','20 min','25 min','30 min','35 min','40 min','45 min'];

export default function Categories() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { categories, categoryMeals, categoryStatus } = useSelector(s => s.recipes);
  const activeCategory = searchParams.get('c') || (categories[0]?.strCategory || '');

  useEffect(() => {
    if (!categories.length) dispatch(fetchCategories());
  }, [dispatch, categories.length]);

  useEffect(() => {
    if (activeCategory && !categoryMeals[activeCategory]) {
      dispatch(fetchByCategory(activeCategory));
    }
  }, [activeCategory, dispatch, categoryMeals]);

  const meals = categoryMeals[activeCategory] || [];
  const activeCat = categories.find(c => c.strCategory === activeCategory);

  return (
    <main className="categories-page container">
      <div className="categories-page__header fade-in">
        <h1 className="categories-page__title">Explore Recipes</h1>
        <p className="categories-page__sub">Browse through {categories.length} categories and discover your next favorite meal</p>
      </div>

      {/* Category pills */}
      <div className="category-pills" role="tablist">
        {categories.map(cat => (
          <button
            key={cat.idCategory}
            role="tab"
            aria-selected={cat.strCategory === activeCategory}
            className={`category-pill${cat.strCategory === activeCategory ? ' active' : ''}`}
            onClick={() => setSearchParams({ c: cat.strCategory })}
          >
            <img src={cat.strCategoryThumb} alt="" />
            {cat.strCategory}
          </button>
        ))}
      </div>

      {/* Active category info */}
      {activeCat && (
        <div className="category-info fade-in">
          <div className="category-info__text">
            <h2 className="category-info__name">{activeCat.strCategory}</h2>
            <p className="category-info__desc">{activeCat.strCategoryDescription?.slice(0, 200)}...</p>
          </div>
          <span className="category-info__count">{meals.length} recipes</span>
        </div>
      )}

      {/* Meals grid */}
      <div className="grid grid--4" style={{paddingBottom:'var(--space-xl)'}}>
        {categoryStatus === 'loading'
          ? Array.from({length: 8}).map((_, i) => (
              <div key={i} className="skeleton" style={{height:260, borderRadius:'var(--radius-2xl)'}} />
            ))
          : meals.map(meal => (
              <RecipeCard
                key={meal.idMeal}
                meal={{ ...meal, cookTime: QUICK_TIMES[parseInt(meal.idMeal) % QUICK_TIMES.length], strCategory: activeCategory }}
                size="sm"
              />
            ))
        }
      </div>

      {!categoryStatus.includes('loading') && meals.length === 0 && (
        <div className="empty-state">
          <span className="material-icons">no_meals</span>
          <p>No recipes found in this category</p>
        </div>
      )}
    </main>
  );
}
