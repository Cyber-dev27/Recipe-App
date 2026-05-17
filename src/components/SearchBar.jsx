import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { searchRecipes } from '../store/recipesSlice';
import { setQuery, addRecentSearch, removeRecentSearch, clearRecentSearches } from '../store/searchSlice';
import './SearchBar.css';

export default function SearchBar({ placeholder = 'Search recipes, cuisines...', large = false }) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { recentSearches } = useSelector(s => s.search);
  const wrapRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const doSearch = useCallback((q) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    dispatch(setQuery(trimmed));
    dispatch(addRecentSearch(trimmed));
    dispatch(searchRecipes(trimmed));
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    setFocused(false);
    setValue('');
  }, [dispatch, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    doSearch(value);
  };

  const showDropdown = focused && recentSearches.length > 0 && !value;

  return (
    <div className={`search-wrap${large ? ' search-wrap--large' : ''}`} ref={wrapRef}>
      <form
        className={`search-bar${large ? ' search-bar--large' : ''}${focused ? ' focused' : ''}`}
        onSubmit={handleSubmit}
        role="search"
      >
        <span className="material-icons search-bar__icon">search</span>
        <input
          id={large ? 'hero-search' : 'global-search'}
          type="search"
          className="search-bar__input"
          placeholder={placeholder}
          value={value}
          onChange={e => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          aria-label="Search recipes"
          autoComplete="off"
        />
        {value && (
          <button
            type="button"
            className="search-bar__clear"
            onClick={() => { setValue(''); }}
            aria-label="Clear search"
          >
            <span className="material-icons">close</span>
          </button>
        )}
        <button type="submit" className="search-bar__btn" aria-label="Submit search">
          <span className="material-icons">arrow_forward</span>
        </button>
      </form>

      {recentSearches.length > 0 && (
        <div className="recent-searches-horizontal fade-in">
          <span className="recent-searches-label">
            <span className="material-icons">history</span>
            Recent:
          </span>
          <div className="recent-chips-container">
            {recentSearches.map((s, i) => (
              <div key={i} className="recent-chip">
                <button
                  type="button"
                  className="recent-chip__name"
                  onClick={() => doSearch(s)}
                >
                  {s}
                </button>
                <button
                  type="button"
                  className="recent-chip__remove"
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(removeRecentSearch(s));
                  }}
                  aria-label={`Remove ${s}`}
                >
                  <span className="material-icons">close</span>
                </button>
              </div>
            ))}
            <button
              type="button"
              className="recent-clear-btn"
              onClick={() => dispatch(clearRecentSearches())}
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
