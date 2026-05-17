# Modern Culinary — The Ultimate Recipe Sanctuary

A stunning, premium, fully responsive, and highly interactive Recipe Finder web application designed with elegant aesthetics, rich animations, and state-of-the-art UX. Powered by React, Vite, Redux Toolkit, and integrated with the TheMealDB API.

## Features

- Captivating Visual Design: Premium glassmorphic cards, modern typography, custom HSL-tailored colors, smooth animations, and polished layouts that wow users at first glance.
- Global Dark Mode: Instantly toggles between light and dark modes with persisted preference using localStorage. Fully styled with custom theme variables.
- Curated Indian Cuisine: Dedicated horizontal featured section on the homepage highlighting the rich culinary heritage of India, using smart API query filters.
- High-Performance Search & Navigation:
  - Fast search with popular keyword suggestions.
  - Smart Search Query Interceptor: Searching for "Indian" or "India" automatically fetches authentic results from the Area API instead of generic keyword searches.
  - Horizontal Search History: Sleek, scrolling history chips with micro-hover states and single-click clear features.
- Automated Nutrition Estimation: Color-coded, beautifully styled interactive cards estimating per-serving Calories, Protein, Carbs, Fat, and Fiber.
- Smart Step-by-Step Instructions: Advanced text parser that automatically sanitizes instruction steps by removing clutter and redundant prefix numbers.
- Favorites Bookmark: Toggle and save your preferred dishes locally for instant offline-supported access.

## Tech Stack

- Frontend Core: React 18, Vite (for blazing fast HMR and builds)
- State Management: Redux Toolkit (managing global state across search history, recipes, categories, and favorites)
- Styling: Modular Vanilla CSS, layout variables, and custom theme overrides
- Routing: React Router DOM (dynamic routing for page-level states)
- Data Source: TheMealDB API
