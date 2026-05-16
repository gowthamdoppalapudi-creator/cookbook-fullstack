import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { FiHeart } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { favoriteService } from '../services/recipeService'
import RecipeCard from '../components/RecipeCard'
import Spinner from '../components/Spinner'

const Favorites = () => {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFavorites()
  }, [])

  const fetchFavorites = async () => {
    try {
      const res = await favoriteService.getAll()
      setFavorites(res.data.favorites)
    } catch {
      toast.error('Failed to load favorites')
    } finally {
      setLoading(false)
    }
  }

  const handleUnsave = async (recipeId) => {
    try {
      await favoriteService.remove(recipeId)
      setFavorites((prev) => prev.filter((r) => r._id !== recipeId))
      toast.success('Removed from favorites')
    } catch {
      toast.error('Failed to remove')
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-warm-dark mb-1">Saved Recipes</h1>
          <p className="text-muted text-sm">
            {favorites.length > 0 ? `${favorites.length} recipe${favorites.length > 1 ? 's' : ''} saved` : 'Nothing saved yet'}
          </p>
        </div>
        <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
          <FiHeart className="text-red-400" size={18} fill="currentColor" />
        </div>
      </div>

      {loading ? (
        <Spinner center />
      ) : favorites.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-6xl mb-5">🍽️</div>
          <h2 className="font-serif text-2xl font-semibold text-warm-dark mb-2">No saved recipes yet</h2>
          <p className="text-muted text-sm mb-6">Start exploring and save recipes you love</p>
          <Link to="/" className="btn-primary">
            Discover Recipes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {favorites.map((recipe) => (
            <RecipeCard
              key={recipe._id}
              recipe={recipe}
              isSaved={true}
              onSave={() => handleUnsave(recipe._id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites
