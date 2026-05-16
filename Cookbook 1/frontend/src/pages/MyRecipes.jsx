import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { FiPlus, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi'
import { recipeService } from '../services/recipeService'
import Spinner from '../components/Spinner'

const CUISINE_EMOJIS = {
  Indian:'🍛',Italian:'🍝',Mexican:'🌮',Chinese:'🥢',
  Thai:'🌿',Mediterranean:'🫒',American:'🍔',Japanese:'🍱',Other:'🍽️',
}

const MyRecipes = () => {
  const navigate = useNavigate()
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMyRecipes()
  }, [])

  const fetchMyRecipes = async () => {
    try {
      const res = await recipeService.getMyRecipes()
      setRecipes(res.data.recipes)
    } catch {
      toast.error('Failed to load your recipes')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this recipe? This cannot be undone.')) return
    try {
      await recipeService.delete(id)
      setRecipes((prev) => prev.filter((r) => r._id !== id))
      toast.success('Recipe deleted')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete')
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-warm-dark mb-1">My Recipes</h1>
          <p className="text-muted text-sm">
            {recipes.length > 0 ? `${recipes.length} recipe${recipes.length > 1 ? 's' : ''} created` : 'No recipes yet'}
          </p>
        </div>
        <Link to="/create" className="btn-primary flex items-center gap-1.5">
          <FiPlus size={15} /> New Recipe
        </Link>
      </div>

      {loading ? (
        <Spinner center />
      ) : recipes.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-6xl mb-5">👨‍🍳</div>
          <h2 className="font-serif text-2xl font-semibold text-warm-dark mb-2">No recipes yet</h2>
          <p className="text-muted text-sm mb-6">Start sharing your culinary creations</p>
          <Link to="/create" className="btn-primary">Create Your First Recipe</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {recipes.map((recipe) => (
            <div
              key={recipe._id}
              className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 hover:border-gray-200 transition-colors"
            >
              {/* Emoji */}
              <div className="w-14 h-14 rounded-xl bg-cream flex items-center justify-center text-3xl flex-shrink-0">
                {CUISINE_EMOJIS[recipe.cuisine] || '🍽️'}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-serif font-semibold text-warm-dark text-base truncate mb-1">
                  {recipe.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="tag-amber">{recipe.cuisine}</span>
                  <span>{recipe.cookingTime} min</span>
                  <span>{recipe.difficulty}</span>
                  <span className="hidden sm:inline">
                    {new Date(recipe.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short', year: 'numeric'
                    })}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => navigate(`/recipes/${recipe._id}`)}
                  title="View"
                  className="w-9 h-9 border border-gray-200 rounded-full flex items-center justify-center text-muted hover:text-accent-green hover:border-accent-green transition-colors"
                >
                  <FiEye size={14} />
                </button>
                <button
                  onClick={() => navigate(`/edit/${recipe._id}`)}
                  title="Edit"
                  className="w-9 h-9 border border-gray-200 rounded-full flex items-center justify-center text-muted hover:text-accent-green hover:border-accent-green transition-colors"
                >
                  <FiEdit2 size={14} />
                </button>
                <button
                  onClick={() => handleDelete(recipe._id)}
                  title="Delete"
                  className="w-9 h-9 border border-gray-200 rounded-full flex items-center justify-center text-muted hover:text-red-500 hover:border-red-300 transition-colors"
                >
                  <FiTrash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyRecipes
