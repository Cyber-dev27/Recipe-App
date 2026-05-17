import React from 'react';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../store/searchSlice';
import './Navbar.css';

export default function Navbar() {
  const dispatch = useDispatch();
  const theme = useSelector(s => s.search.theme);
  const isDark = theme === 'dark';

  return (
    <>
      {/* Top bar */}
      <header className="navbar-top">
        <div className="container navbar-top__inner">
          <NavLink to="/" className="navbar-brand">
            <span className="navbar-brand__icon">🍳</span>
            <span className="navbar-brand__name">Modern Culinary</span>
          </NavLink>

          <nav className="navbar-top__links">
            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} end>Home</NavLink>
            <NavLink to="/categories" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Explore</NavLink>
            <NavLink to="/search" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Search</NavLink>
            <NavLink to="/favorites" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Favorites</NavLink>
          </nav>

          <button
            className="theme-toggle"
            onClick={() => dispatch(toggleTheme())}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            <span className="material-icons">{isDark ? 'light_mode' : 'dark_mode'}</span>
          </button>
        </div>
      </header>

      {/* Bottom mobile nav */}
      <nav className="bottom-nav">
        <NavLink to="/" className={({ isActive }) => 'bottom-nav__item' + (isActive ? ' active' : '')} end>
          <span className="material-icons">home</span>
          <span>Home</span>
        </NavLink>
        <NavLink to="/categories" className={({ isActive }) => 'bottom-nav__item' + (isActive ? ' active' : '')}>
          <span className="material-icons">category</span>
          <span>Explore</span>
        </NavLink>
        <NavLink to="/search" className={({ isActive }) => 'bottom-nav__item' + (isActive ? ' active' : '')}>
          <span className="material-icons">search</span>
          <span>Search</span>
        </NavLink>
        <NavLink to="/favorites" className={({ isActive }) => 'bottom-nav__item' + (isActive ? ' active' : '')}>
          <span className="material-icons">favorite</span>
          <span>Saved</span>
        </NavLink>
        <button className="bottom-nav__item" onClick={() => dispatch(toggleTheme())} aria-label="Toggle theme">
          <span className="material-icons">{isDark ? 'light_mode' : 'dark_mode'}</span>
          <span>Theme</span>
        </button>
      </nav>
    </>
  );
}
