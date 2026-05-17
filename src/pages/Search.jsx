import React, { useEffect, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { searchRecipes, clearSearchResults } from '../store/recipesSlice';
import { setQuery } from '../store/searchSlice';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import './Search.css';

const QUICK_TIMES = ['15 min','20 min','25 min','30 min','35 min','40 min'];
const SUGGESTIONS = ['Chicken','Pasta','Beef','Salad','Soup','Fish','Pizza','Sushi','Tacos','Pancakes'];

export default function Search() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { searchResults, status } = useSelector(s => s.recipes);
  const { query } = useSelector(s => s.search);

  useEffect(() => {
    const q = searchParams.get('q') || '';
    dispatch(setQuery(q));
    if (q) {
      dispatch(searchRecipes(q));
    } else {
      dispatch(clearSearchResults());
    }
  }, [searchParams, dispatch]);

  const loading = status === 'loading';

  return (
    <main className="search-page container">
      <div className="search-page__top fade-in">
        <h1 className="search-page__title">Search Recipes</h1>
        <p className="search-page__sub">Find dishes by name, cuisine, or ingredient</p>
        <SearchBar large placeholder="e.g. Chicken Tikka, Pasta, Beef Stew..." />
      </div>

      {!query && (
        <div className="search-suggestions fade-in">
          <h2 className="search-suggestions__title">Popular Searches</h2>
          <div className="search-suggestions__chips">
            {SUGGESTIONS.map(s => (
              <button key={s} className="suggestion-chip" onClick={() => {
                navigate(`/search?q=${encodeURIComponent(s)}`);
              }}>{s}</button>
            ))}
          </div>
        </div>
      )}

      {query && (
        <div className="search-results fade-in">
          <div className="search-results__header">
            <h2>
              {loading ? 'Searching...' : `${searchResults.length} result${searchResults.length !== 1 ? 's' : ''} for`}
              {!loading && <span className="search-results__query"> "{query}"</span>}
            </h2>
          </div>

          {loading && (
            <div className="grid grid--4">
              {Array.from({length: 8}).map((_, i) => (
                <div key={i} className="skeleton" style={{height:260, borderRadius:'var(--radius-2xl)'}} />
              ))}
            </div>
          )}

          {!loading && searchResults.length > 0 && (
            <div className="grid grid--4">
              {searchResults.map(meal => (
                <RecipeCard
                  key={meal.idMeal}
                  meal={{...meal, cookTime: QUICK_TIMES[parseInt(meal.idMeal) % QUICK_TIMES.length]}}
                  size="sm"
                />
              ))}
            </div>
          )}

          {!loading && searchResults.length === 0 && (
            <div className="empty-state">
              <span className="material-icons">search_off</span>
              <p>No recipes found for "{query}"</p>
              <span>Try a different keyword or browse categories</span>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
