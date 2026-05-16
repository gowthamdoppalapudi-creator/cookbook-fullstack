# CookBook — Virtual Kitchen Assistant

A full-stack MERN application with JWT authentication for discovering, creating, and managing recipes.

---

## Tech Stack

**Frontend:** React + Vite, Tailwind CSS, React Router DOM, Axios, React Icons, React Toastify  
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs

---

## Project Structure

```
cookbook/
├── frontend/              # React (Vite) app
│   └── src/
│       ├── components/    # Navbar, RecipeCard, RecipeForm, SearchBar, Spinner
│       ├── context/       # AuthContext (global auth state)
│       ├── pages/         # Home, Login, Register, RecipeDetail, CreateRecipe, EditRecipe, Favorites, MyRecipes, Profile, NotFound
│       ├── routes/        # PrivateRoute
│       ├── services/      # api.js (axios instance), recipeService.js
│       └── App.jsx
│
└── backend/               # Node + Express API
    ├── controllers/       # auth, recipe, favorite, user
    ├── models/            # User, Recipe, Favorite
    ├── routes/            # auth, recipe, favorite, user
    ├── middleware/        # auth.middleware.js (JWT protect)
    ├── config/            # db.js
    └── server.js
```

---

## Setup Instructions

### Prerequisites
- Node.js v18+ and npm
- MongoDB running locally (or MongoDB Atlas URI)

---

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file (already provided — edit your values):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/cookbook
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

Start backend:
```bash
npm run dev      # development (nodemon)
npm start        # production
```

Backend runs on: `http://localhost:5000`

---

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

> The Vite proxy is configured to forward `/api` requests to `http://localhost:5000` automatically.

---

## API Endpoints

### Auth
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login and get JWT |
| GET | `/api/auth/me` | Private | Get logged-in user |

### Recipes
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | `/api/recipes` | Public | Get all recipes (search, filter, paginate) |
| GET | `/api/recipes/:id` | Public | Get single recipe |
| GET | `/api/recipes/my-recipes` | Private | Get current user's recipes |
| POST | `/api/recipes` | Private | Create new recipe |
| PUT | `/api/recipes/:id` | Private (owner) | Update recipe |
| DELETE | `/api/recipes/:id` | Private (owner) | Delete recipe |

### Favorites
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | `/api/favorites` | Private | Get all saved recipes |
| POST | `/api/favorites/:recipeId` | Private | Save a recipe |
| DELETE | `/api/favorites/:recipeId` | Private | Remove from favorites |

### User
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | `/api/users/profile` | Private | Get profile |
| PUT | `/api/users/profile` | Private | Update name & bio |
| PUT | `/api/users/change-password` | Private | Change password |

---

## Features

- ✅ JWT Authentication (Register / Login / Protected Routes)
- ✅ Password hashing with bcryptjs
- ✅ Full CRUD for Recipes (Create, Read, Update, Delete)
- ✅ Search recipes by name, ingredient, or cuisine
- ✅ Filter by cuisine type and difficulty
- ✅ Pagination
- ✅ Save / unsave recipes (Favorites)
- ✅ My Recipes dashboard
- ✅ User profile with bio + change password
- ✅ Interactive ingredient checklist on recipe detail
- ✅ Owner-only edit/delete controls
- ✅ Responsive design (mobile + desktop)
- ✅ Toast notifications for all actions
- ✅ 404 page

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Backend port (default 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for signing tokens |
| `JWT_EXPIRES_IN` | Token expiry (e.g. `7d`) |
| `NODE_ENV` | `development` or `production` |

---

## MongoDB Atlas (Cloud DB)

If using Atlas instead of local MongoDB:
1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Click Connect → Drivers → copy connection string
4. Replace `MONGO_URI` in `.env`:
```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/cookbook?retryWrites=true&w=majority
```

---

## Testing with Postman

1. Register: `POST /api/auth/register` with `{ name, email, password }`
2. Login: `POST /api/auth/login` → copy the token from response
3. For protected routes, add Header: `Authorization: Bearer <your_token>`
