import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const BASE = 'https://www.themealdb.com/api/json/v1/1';

export const fetchCategories = createAsyncThunk('recipes/fetchCategories', async () => {
  const res = await fetch(`${BASE}/categories.php`);
  const data = await res.json();
  return data.categories;
});

export const fetchByCategory = createAsyncThunk('recipes/fetchByCategory', async (category) => {
  const res = await fetch(`${BASE}/filter.php?c=${category}`);
  const data = await res.json();
  return { category, meals: data.meals || [] };
});

export const fetchRecipeById = createAsyncThunk('recipes/fetchRecipeById', async (id) => {
  const res = await fetch(`${BASE}/lookup.php?i=${id}`);
  const data = await res.json();
  return data.meals?.[0] || null;
});

export const fetchRandom = createAsyncThunk('recipes/fetchRandom', async () => {
  const promises = Array.from({ length: 6 }, () =>
    fetch(`${BASE}/random.php`).then(r => r.json()).then(d => d.meals?.[0])
  );
  return Promise.all(promises);
});

export const searchRecipes = createAsyncThunk('recipes/searchRecipes', async (query) => {
  const qLower = String(query || '').toLowerCase().trim();
  if (qLower === 'indian' || qLower === 'india') {
    const res = await fetch(`${BASE}/filter.php?a=India`);
    const data = await res.json();
    return data.meals || [];
  }
  const res = await fetch(`${BASE}/search.php?s=${query}`);
  const data = await res.json();
  return data.meals || [];
});

// Fetch Indian recipes by area
export const fetchIndianRecipes = createAsyncThunk('recipes/fetchIndianRecipes', async () => {
  const res = await fetch(`${BASE}/filter.php?a=India`);
  const data = await res.json();
  return data.meals || [];
});

const recipesSlice = createSlice({
  name: 'recipes',
  initialState: {
    categories: [],
    categoryMeals: {},
    selectedRecipe: null,
    randomMeals: [],
    searchResults: [],
    indianMeals: [],
    indianStatus: 'idle',
    status: 'idle',
    categoryStatus: 'idle',
    detailStatus: 'idle',
    randomStatus: 'idle',
    error: null,
  },
  reducers: {
    clearSelectedRecipe(state) { state.selectedRecipe = null; },
    clearSearchResults(state) { state.searchResults = []; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = 'failed'; state.error = action.error.message;
      })

      .addCase(fetchByCategory.pending, (state) => { state.categoryStatus = 'loading'; })
      .addCase(fetchByCategory.fulfilled, (state, action) => {
        state.categoryStatus = 'succeeded';
        state.categoryMeals[action.payload.category] = action.payload.meals;
      })
      .addCase(fetchByCategory.rejected, (state) => { state.categoryStatus = 'failed'; })

      .addCase(fetchRecipeById.pending, (state) => { state.detailStatus = 'loading'; state.selectedRecipe = null; })
      .addCase(fetchRecipeById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedRecipe = action.payload;
      })
      .addCase(fetchRecipeById.rejected, (state) => { state.detailStatus = 'failed'; })

      .addCase(fetchRandom.pending, (state) => { state.randomStatus = 'loading'; })
      .addCase(fetchRandom.fulfilled, (state, action) => {
        state.randomStatus = 'succeeded';
        state.randomMeals = action.payload.filter(Boolean);
      })

      .addCase(searchRecipes.pending, (state) => { state.status = 'loading'; })
      .addCase(searchRecipes.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.searchResults = action.payload;
      })

      // Indian recipes
      .addCase(fetchIndianRecipes.pending, (state) => { state.indianStatus = 'loading'; })
      .addCase(fetchIndianRecipes.fulfilled, (state, action) => {
        state.indianStatus = 'succeeded';
        state.indianMeals = action.payload;
      })
      .addCase(fetchIndianRecipes.rejected, (state) => { state.indianStatus = 'failed'; });
  },
});

export const { clearSelectedRecipe, clearSearchResults } = recipesSlice.actions;
export default recipesSlice.reducer;
