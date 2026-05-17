import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories, fetchRandom, fetchIndianRecipes } from '../store/recipesSlice';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/RecipeCard';
import { Link } from 'react-router-dom';
import './Home.css';

const TIMES = ['15 min', '20 min', '25 min', '30 min', '35 min', '40 min', '45 min'];
const seedTime = (id) => TIMES[Math.abs(parseInt(String(id || '0').slice(-3), 10)) % TIMES.length];

export default function Home() {
  const dispatch = useDispatch();
  const { categories, randomMeals, randomStatus, indianMeals, indianStatus } = useSelector(s => s.recipes);

  useEffect(() => {
    if (randomStatus === 'idle') dispatch(fetchRandom());
    if (!categories.length) dispatch(fetchCategories());
    if (indianStatus === 'idle') dispatch(fetchIndianRecipes());
  }, [dispatch, randomStatus, categories.length, indianStatus]);

  const trending    = randomMeals.slice(0, 3);
  const recommended = randomMeals.slice(3, 6);
  // Shuffle 8 indian meals shown on homepage
  const featuredIndian = indianMeals.slice(0, 8);

  return (
    <main className="home">

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="container hero__inner">
          <div className="hero__text fade-in">
            <span className="hero__badge">✨ Your Culinary Sanctuary</span>
            <h1 className="hero__title">Discover Delicious<br /><span>Recipes Instantly</span></h1>
            <p className="hero__sub">Personalized recipes for every mood and diet. Your kitchen, reimagined.</p>
            <SearchBar large placeholder="Search recipes, cuisines, ingredients..." />
            <div className="hero__tags">
              {['Chicken', 'Seafood', 'Vegetarian', 'Beef', 'Pasta', 'Dessert', 'Indian'].map(tag => (
                <Link
                  key={tag}
                  to={tag === 'Indian' ? '/search?q=Indian' : `/categories?c=${tag}`}
                  className="hero__tag"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
          <div className="hero__stats fade-in">
            <div className="hero__stat"><span className="hero__stat-val">300+</span><span>Recipes</span></div>
            <div className="hero__stat"><span className="hero__stat-val">25+</span><span>Categories</span></div>
            <div className="hero__stat"><span className="hero__stat-val">195</span><span>Cuisines</span></div>
          </div>
        </div>
      </section>

      {/* ── Trending ── */}
      <section className="section container">
        <div className="section__header">
          <div>
            <h2 className="section__title">🔥 Trending Now</h2>
            <p className="section__sub">The most loved recipes this week</p>
          </div>
          <Link to="/categories" className="section__link">View All <span className="material-icons">arrow_forward</span></Link>
        </div>
        <div className="grid grid--3">
          {randomStatus === 'loading'
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ height: 320, borderRadius: 'var(--radius-2xl)' }} />
              ))
            : trending.map(meal => meal && (
                <RecipeCard key={meal.idMeal} meal={{ ...meal, cookTime: seedTime(meal.idMeal) }} />
              ))
          }
        </div>
      </section>

      {/* ── Category chips ── */}
      <section className="cat-strip container">
        <h2 className="section__title" style={{ marginBottom: 'var(--space-md)' }}>Browse by Category</h2>
        <div className="cat-strip__scroll">
          {categories.slice(0, 14).map(cat => (
            <Link key={cat.idCategory} to={`/categories?c=${cat.strCategory}`} className="cat-chip">
              <img src={cat.strCategoryThumb} alt={cat.strCategory} />
              <span>{cat.strCategory}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Indian Recipes ── */}
      <section className="section indian-section">
        <div className="indian-section__bg" />
        <div className="container">
          <div className="section__header">
            <div>
              <h2 className="section__title">🇮🇳 Indian Cuisine</h2>
              <p className="section__sub">Authentic flavors from the heart of India</p>
            </div>
            <Link to="/search?q=Indian" className="section__link">
              View All <span className="material-icons">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid--4">
            {indianStatus === 'loading' || indianStatus === 'idle'
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="skeleton" style={{ height: 260, borderRadius: 'var(--radius-2xl)' }} />
                ))
              : featuredIndian.map(meal => (
                  <RecipeCard
                    key={meal.idMeal}
                    meal={{ ...meal, cookTime: seedTime(meal.idMeal), strCategory: 'Indian' }}
                    size="sm"
                  />
                ))
            }
          </div>
        </div>
      </section>

      {/* ── Recommended ── */}
      <section className="section container">
        <div className="section__header">
          <div>
            <h2 className="section__title">⭐ Recommended For You</h2>
            <p className="section__sub">Curated picks based on popular choices</p>
          </div>
        </div>
        <div className="grid grid--3">
          {randomStatus === 'loading'
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ height: 280, borderRadius: 'var(--radius-2xl)' }} />
              ))
            : recommended.map(meal => meal && (
                <RecipeCard key={meal.idMeal} meal={{ ...meal, cookTime: seedTime(meal.idMeal) }} />
              ))
          }
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section__title" style={{ textAlign: 'center', marginBottom: 'var(--space-lg)' }}>What Our Cooks Say</h2>
          <div className="testimonials__grid">
            {[
              { quote: 'The recipe planner has completely changed my weeknights. Simple, delicious, and so organized!', author: 'Sarah M.', role: 'Home Cook', avatar: 'S' },
              { quote: 'As a beginner, the step-by-step instructions are incredibly accurate. Highly recommend!', author: 'James K.', role: 'Cooking Enthusiast', avatar: 'J' },
              { quote: 'The Indian cuisine section is a gem. Authentic recipes that actually taste like home!', author: 'Priya L.', role: 'Food Blogger', avatar: 'P' },
            ].map((t, i) => (
              <div key={i} className="testimonial-card">
                <span className="testimonial-card__stars">★★★★★</span>
                <p className="testimonial-card__quote">"{t.quote}"</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">{t.avatar}</div>
                  <div>
                    <strong>{t.author}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
