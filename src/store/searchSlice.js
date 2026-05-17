import { createSlice } from '@reduxjs/toolkit';

const storedRecent = JSON.parse(localStorage.getItem('rf_recent_searches') || '[]');
const storedTheme = localStorage.getItem('rf_theme') || 'light';

// Apply theme on load
document.documentElement.setAttribute('data-theme', storedTheme);

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    query: '',
    activeCategory: 'All',
    activeArea: '',
    recentSearches: storedRecent, // max 4
    theme: storedTheme,
  },
  reducers: {
    setQuery(state, action) { state.query = action.payload; },
    setActiveCategory(state, action) { state.activeCategory = action.payload; },
    setActiveArea(state, action) { state.activeArea = action.payload; },
    resetSearch(state) {
      state.query = '';
      state.activeCategory = 'All';
      state.activeArea = '';
    },
    addRecentSearch(state, action) {
      const q = action.payload.trim();
      if (!q) return;
      // Remove duplicate then prepend
      state.recentSearches = [q, ...state.recentSearches.filter(s => s.toLowerCase() !== q.toLowerCase())].slice(0, 4);
      localStorage.setItem('rf_recent_searches', JSON.stringify(state.recentSearches));
    },
    removeRecentSearch(state, action) {
      state.recentSearches = state.recentSearches.filter(s => s !== action.payload);
      localStorage.setItem('rf_recent_searches', JSON.stringify(state.recentSearches));
    },
    clearRecentSearches(state) {
      state.recentSearches = [];
      localStorage.removeItem('rf_recent_searches');
    },
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', state.theme);
      localStorage.setItem('rf_theme', state.theme);
    },
    setTheme(state, action) {
      state.theme = action.payload;
      document.documentElement.setAttribute('data-theme', action.payload);
      localStorage.setItem('rf_theme', action.payload);
    },
  },
});

export const {
  setQuery,
  setActiveCategory,
  setActiveArea,
  resetSearch,
  addRecentSearch,
  removeRecentSearch,
  clearRecentSearches,
  toggleTheme,
  setTheme,
} = searchSlice.actions;

export default searchSlice.reducer;
