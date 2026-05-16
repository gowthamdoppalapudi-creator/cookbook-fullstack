import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import { AuthProvider } from './context/AuthContext'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import PrivateRoute from './routes/PrivateRoute'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import RecipeDetail from './pages/RecipeDetail'
import CreateRecipe from './pages/CreateRecipe'
import EditRecipe from './pages/EditRecipe'
import Favorites from './pages/Favorites'
import MyRecipes from './pages/MyRecipes'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'

function AppInner() {
  const { dark } = useTheme()
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: dark ? '#141210' : '#FDFAF5',
      color: dark ? '#F0EDE8' : '#1C1814',
      transition: 'background-color 0.3s ease, color 0.3s ease'
    }}>
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/recipes/:id" element={<RecipeDetail />} />
            <Route path="/create" element={<PrivateRoute><CreateRecipe /></PrivateRoute>} />
            <Route path="/edit/:id" element={<PrivateRoute><EditRecipe /></PrivateRoute>} />
            <Route path="/favorites" element={<PrivateRoute><Favorites /></PrivateRoute>} />
            <Route path="/my-recipes" element={<PrivateRoute><MyRecipes /></PrivateRoute>} />
            <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <ToastContainer position="bottom-right" autoClose={3000} />
      </BrowserRouter>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppInner />
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
