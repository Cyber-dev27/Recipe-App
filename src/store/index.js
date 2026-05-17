import { configureStore } from '@reduxjs/toolkit';
import recipesReducer from './recipesSlice';
import favoritesReducer from './favoritesSlice';
import searchReducer from './searchSlice';

export const store = configureStore({
  reducer: {
    recipes: recipesReducer,
    favorites: favoritesReducer,
    search: searchReducer,
  },
});

export default store;
