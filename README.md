# 🍳 Recipe Finder

A clean, fast recipe search app built with React + Vite. Search any dish or ingredient and instantly browse recipes with images, cook time, servings, ingredients, and instructions.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Spoonacular](https://img.shields.io/badge/API-Spoonacular-D9A33B)

---

## ✨ Features

- 🔍 Search recipes by dish name or ingredient
- 🖼️ Browse results in a responsive recipe grid
- 📖 Click any recipe for a detailed view — ingredients, instructions, cook time, servings
- ⚡ Real-time data from the Spoonacular API
- 🎨 Custom cookbook-inspired UI design

## 🛠️ Tech Stack

- **React** — UI library
- **Vite** — build tool & dev server
- **Spoonacular API** — recipe data
- **Custom CSS** — no UI framework, hand-built design system

## 📂 Project Structure

```
recipe-finder/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx       # Search input + submit
│   │   ├── RecipeCard.jsx      # Single recipe preview card
│   │   ├── RecipeGrid.jsx      # Grid layout of recipe cards
│   │   └── RecipeModal.jsx     # Full recipe detail popup
│   ├── hooks/
│   │   └── useRecipes.js       # API calls + state management
│   ├── App.jsx
│   └── App.css
```

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/swethayuvaraj02/recipe-finder.git
cd recipe-finder
```

### 2. Install dependencies
```bash
npm install
```

### 3. Add your API key
Get a free key at [spoonacular.com/food-api](https://spoonacular.com/food-api) (150 requests/day, no credit card needed).

Create a `.env` file in the root folder:
```
VITE_SPOONACULAR_API_KEY=your_api_key_here
```

### 4. Run the app
```bash
npm run dev
```

Visit `http://localhost:5173`

## 📌 Known Limitation

Some recipes in Spoonacular's free database don't include full ingredient lists or instructions. In those cases, the app gracefully shows a fallback message instead of breaking.

## 🔮 Future Improvements

- [ ] Save favorite recipes (localStorage)
- [ ] Filter by diet type (vegetarian, vegan, gluten-free)
- [ ] Pagination for more results
- [ ] Deploy live demo (Vercel/Netlify)

---

Built as a portfolio project to practice React state management, custom hooks, and third-party API integration.
