import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipeById, clearSelectedRecipe } from '../store/recipesSlice';
import { toggleFavorite } from '../store/favoritesSlice';
import './RecipeDetail.css';

/* ── helpers ── */
function getIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const meas = meal[`strMeasure${i}`];
    if (ing && ing.trim()) list.push({ ingredient: ing.trim(), measure: (meas || '').trim() });
  }
  return list;
}

/**
 * Smart instruction parser — handles formats like:
 *   "Step 1\nDo something\n\n1. Do thing\n2. Do other thing"
 * Returns array of clean step strings.
 */
function parseInstructions(raw = '') {
  if (!raw) return [];

  // Normalise line endings
  let text = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  // Remove leading "Step N" labels and leading numbers like "1." or "1)"
  text = text.replace(/\bStep\s+\d+[\.\:\-]?\s*/gi, '');
  text = text.replace(/^\s*\d+[\.\)]\s+/gm, '');

  // Split on double newlines first (paragraphs), then single newlines
  let steps = text
    .split(/\n{2,}/)
    .flatMap(block => block.split('\n'))
    .map(s => s.trim())
    .filter(s => s.length > 8); // discard very short fragments

  return steps;
}

/** Estimate nutrition based on category & ingredient count */
function estimateNutrition(meal, ingredients) {
  const cat = (meal.strCategory || '').toLowerCase();
  const area = (meal.strArea || '').toLowerCase();
  const count = ingredients.length;

  const presets = {
    chicken:  { cal: 320, protein: 34, carbs: 14, fat: 12, fiber: 3 },
    beef:     { cal: 420, protein: 32, carbs: 8,  fat: 22, fiber: 2 },
    seafood:  { cal: 280, protein: 30, carbs: 10, fat: 10, fiber: 2 },
    lamb:     { cal: 380, protein: 28, carbs: 6,  fat: 20, fiber: 2 },
    pasta:    { cal: 380, protein: 14, carbs: 58, fat: 10, fiber: 4 },
    dessert:  { cal: 450, protein: 6,  carbs: 65, fat: 18, fiber: 2 },
    vegetarian:{ cal: 260, protein: 10, carbs: 38, fat: 8, fiber: 8 },
    vegan:    { cal: 230, protein: 8,  carbs: 36, fat: 6, fiber: 10 },
    pork:     { cal: 370, protein: 28, carbs: 10, fat: 20, fiber: 2 },
    breakfast:{ cal: 340, protein: 16, carbs: 34, fat: 14, fiber: 4 },
    side:     { cal: 180, protein: 5,  carbs: 28, fat: 6, fiber: 4 },
  };

  let base = presets[cat] || { cal: 310, protein: 18, carbs: 28, fat: 12, fiber: 3 };

  // Scale slightly by ingredient count
  const scale = 0.9 + (count / 20) * 0.3;
  return {
    calories: Math.round(base.cal * scale),
    protein:  Math.round(base.protein * scale),
    carbs:    Math.round(base.carbs * scale),
    fat:      Math.round(base.fat * scale),
    fiber:    Math.round(base.fiber * scale),
  };
}

const NUTR_CONFIG = [
  { key: 'calories', label: 'Calories',  unit: 'kcal', icon: 'local_fire_department', color: '#ff7a00' },
  { key: 'protein',  label: 'Protein',   unit: 'g',    icon: 'fitness_center',        color: '#2e7d32' },
  { key: 'carbs',    label: 'Carbs',     unit: 'g',    icon: 'grain',                 color: '#1565c0' },
  { key: 'fat',      label: 'Fat',       unit: 'g',    icon: 'opacity',               color: '#6a1b9a' },
  { key: 'fiber',    label: 'Fiber',     unit: 'g',    icon: 'eco',                   color: '#00695c' },
];

export default function RecipeDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedRecipe: meal, detailStatus } = useSelector(s => s.recipes);
  const favorites = useSelector(s => s.favorites.items);
  const isFav = favorites.some(f => f.idMeal === id);

  useEffect(() => {
    dispatch(fetchRecipeById(id));
    window.scrollTo(0, 0);
    return () => dispatch(clearSelectedRecipe());
  }, [id, dispatch]);

  /* ── Loading skeleton ── */
  if (detailStatus === 'loading') return (
    <div className="rd-skeleton container">
      <div className="skeleton rd-skeleton__img" />
      <div className="rd-skeleton__body">
        <div className="skeleton" style={{ height: 36, width: '55%', marginBottom: 12 }} />
        <div className="skeleton" style={{ height: 20, width: '75%', marginBottom: 8 }} />
        <div className="skeleton" style={{ height: 20, width: '60%', marginBottom: 32 }} />
        <div className="rd-skeleton__nutr">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 100, borderRadius: 'var(--radius-xl)' }} />
          ))}
        </div>
      </div>
    </div>
  );

  if (!meal) return null;

  const ingredients = getIngredients(meal);
  const steps = parseInstructions(meal.strInstructions);
  const nutrition = estimateNutrition(meal, ingredients);

  const handleFav = () =>
    dispatch(toggleFavorite({
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strMealThumb: meal.strMealThumb,
      strCategory: meal.strCategory,
    }));

  return (
    <article className="rd">
      {/* ── Hero ── */}
      <div className="rd__hero-wrap container">
        <div className="rd__hero">
          <img src={meal.strMealThumb} alt={meal.strMeal} className="rd__hero-img" />
          <div className="rd__hero-actions">
            <button className="rd__icon-btn" onClick={() => navigate(-1)} aria-label="Go back">
              <span className="material-icons">arrow_back</span>
            </button>
            <button
              className={`rd__icon-btn rd__icon-btn--fav${isFav ? ' active' : ''}`}
              onClick={handleFav}
              aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
            >
              <span className="material-icons">{isFav ? 'favorite' : 'favorite_border'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="rd__body container">

        {/* Badges */}
        <div className="rd__badges fade-in">
          {meal.strCategory && <span className="badge badge--primary">{meal.strCategory}</span>}
          {meal.strArea && <span className="badge badge--area"><span className="material-icons">public</span>{meal.strArea}</span>}
          {meal.strTags?.split(',').filter(Boolean).map(tag => (
            <span key={tag} className="badge badge--outline">{tag.trim()}</span>
          ))}
        </div>

        {/* Title */}
        <h1 className="rd__title fade-in">{meal.strMeal}</h1>

        {/* Quick stats strip */}
        <div className="rd__stats-strip fade-in">
          <div className="rd-stat"><span className="material-icons">restaurant</span><div><strong>{ingredients.length}</strong><span>Ingredients</span></div></div>
          <div className="rd-stat-divider" />
          <div className="rd-stat"><span className="material-icons">schedule</span><div><strong>~30</strong><span>Minutes</span></div></div>
          <div className="rd-stat-divider" />
          <div className="rd-stat"><span className="material-icons">signal_cellular_alt</span><div><strong>Medium</strong><span>Difficulty</span></div></div>
          <div className="rd-stat-divider" />
          <div className="rd-stat"><span className="material-icons">people</span><div><strong>4</strong><span>Servings</span></div></div>
        </div>

        {/* ── Nutrition boxes ── */}
        <section className="rd__nutrition fade-in" aria-label="Estimated nutrition per serving">
          <div className="rd__section-header">
            <h2 className="rd__section-title">
              <span className="material-icons">monitor_heart</span> Nutrition Per Serving
            </h2>
            <span className="rd__nutr-disclaimer">* Estimated values</span>
          </div>
          <div className="nutr-grid">
            {NUTR_CONFIG.map(n => (
              <div key={n.key} className="nutr-card" style={{ '--nutr-color': n.color }}>
                <span className="material-icons nutr-card__icon">{n.icon}</span>
                <span className="nutr-card__val">{nutrition[n.key]}<sub>{n.unit}</sub></span>
                <span className="nutr-card__label">{n.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Main grid ── */}
        <div className="rd__grid">

          {/* Ingredients panel */}
          <section className="rd__ingredients fade-in">
            <div className="rd__section-header">
              <h2 className="rd__section-title">
                <span className="material-icons">list_alt</span> Ingredients
              </h2>
              <span className="rd__count">{ingredients.length} items</span>
            </div>
            <ul className="ing-list">
              {ingredients.map(({ ingredient, measure }, i) => (
                <li key={i} className="ing-item">
                  <span className="ing-item__dot" />
                  <span className="ing-item__name">{ingredient}</span>
                  {measure && <span className="ing-item__measure">{measure}</span>}
                </li>
              ))}
            </ul>
          </section>

          {/* Instructions */}
          <section className="rd__instructions fade-in">
            <div className="rd__section-header">
              <h2 className="rd__section-title">
                <span className="material-icons">menu_book</span> Instructions
              </h2>
              <span className="rd__count">{steps.length} steps</span>
            </div>
            <ol className="steps-list">
              {steps.map((step, i) => (
                <li key={i} className="step-item">
                  <div className="step-item__num">{i + 1}</div>
                  <div className="step-item__body">
                    <p>{step}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* ── External links ── */}
        {(meal.strYoutube || meal.strSource) && (
          <div className="rd__links fade-in">
            {meal.strYoutube && (
              <a href={meal.strYoutube} target="_blank" rel="noopener noreferrer" className="ext-btn ext-btn--yt">
                <span className="material-icons">play_circle</span> Watch on YouTube
              </a>
            )}
            {meal.strSource && (
              <a href={meal.strSource} target="_blank" rel="noopener noreferrer" className="ext-btn">
                <span className="material-icons">open_in_new</span> Original Recipe
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
