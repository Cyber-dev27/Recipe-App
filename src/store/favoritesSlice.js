import { createSlice } from '@reduxjs/toolkit';

const stored = JSON.parse(localStorage.getItem('rf_favorites') || '[]');

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: { items: stored },
  reducers: {
    toggleFavorite(state, action) {
      const meal = action.payload;
      const idx = state.items.findIndex(f => f.idMeal === meal.idMeal);
      if (idx >= 0) {
        state.items.splice(idx, 1);
      } else {
        state.items.push(meal);
      }
      localStorage.setItem('rf_favorites', JSON.stringify(state.items));
    },
    removeFavorite(state, action) {
      state.items = state.items.filter(f => f.idMeal !== action.payload);
      localStorage.setItem('rf_favorites', JSON.stringify(state.items));
    },
  },
});

export const { toggleFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
