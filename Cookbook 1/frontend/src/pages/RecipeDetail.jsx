import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { FiClock, FiUsers, FiArrowLeft, FiHeart, FiEdit2, FiTrash2 } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { recipeService, favoriteService } from '../services/recipeService'
import Spinner from '../components/Spinner'

const CUISINE_EMOJIS = {
  Indian:'🍛',Italian:'🍝',Mexican:'🌮',Chinese:'🥢',
  Thai:'🌿',Mediterranean:'🫒',American:'🍔',Japanese:'🍱',Other:'🍽️',
}
const BG_COLORS = {
  Indian:'from-amber-50 to-amber-100',Italian:'from-red-50 to-orange-100',
  Mexican:'from-green-50 to-lime-100',Chinese:'from-red-50 to-pink-100',
  Thai:'from-teal-50 to-green-100',Mediterranean:'from-blue-50 to-cyan-100',
  American:'from-yellow-50 to-amber-100',Japanese:'from-pink-50 to-rose-100',
  Other:'from-gray-50 to-gray-100',
}

const RecipeDetail = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isSaved, setIsSaved] = useState(false)
  const [checkedIngredients, setCheckedIngredients] = useState(new Set())

  useEffect(() => {
    fetchRecipe()
    if (user) checkIfSaved()
  }, [id])

  const fetchRecipe = async () => {
    try {
      const res = await recipeService.getById(id)
      setRecipe(res.data.recipe)
    } catch {
      toast.error('Recipe not found')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const checkIfSaved = async () => {
    try {
      const res = await favoriteService.getAll()
      setIsSaved(res.data.favorites.some((r) => r._id === id))
    } catch {}
  }

  const handleSave = async () => {
    if (!user) return toast.info('Please sign in to save recipes')
    try {
      if (isSaved) {
        await favoriteService.remove(id)
        setIsSaved(false)
        toast.success('Removed from favorites')
      } else {
        await favoriteService.add(id)
        setIsSaved(true)
        toast.success('Saved to favorites!')
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Delete this recipe? This cannot be undone.')) return
    try {
      await recipeService.delete(id)
      toast.success('Recipe deleted')
      navigate('/my-recipes')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete')
    }
  }

  const toggleIngredient = (i) => {
    setCheckedIngredients((prev) => {
      const s = new Set(prev)
      s.has(i) ? s.delete(i) : s.add(i)
      return s
    })
  }

  if (loading) return <Spinner center />
  if (!recipe) return null

  const isOwner = user && recipe.createdBy?._id === user._id
  const emoji = CUISINE_EMOJIS[recipe.cuisine] || '🍽️'
  const bg = BG_COLORS[recipe.cuisine] || BG_COLORS.Other

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-muted hover:text-accent-green mb-6 transition-colors"
      >
        <FiArrowLeft size={15} /> Back to recipes
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main */}
        <div className="lg:col-span-2">
          {/* Hero image */}
          <div className={`h-72 rounded-2xl bg-gradient-to-br ${bg} flex items-center justify-center mb-6`}>
            <span className="text-8xl">{emoji}</span>
          </div>

          {/* Title & badges */}
          <div className="flex items-start justify-between gap-4 mb-3">
            <h1 className="font-serif text-3xl font-semibold text-warm-dark leading-tight">{recipe.title}</h1>
            {isOwner && (
              <div className="flex gap-2 flex-shrink-0">
                <Link
                  to={`/edit/${recipe._id}`}
                  className="w-9 h-9 border border-gray-200 rounded-full flex items-center justify-center text-muted hover:text-accent-green hover:border-accent-green transition-colors"
                >
                  <FiEdit2 size={15} />
                </Link>
                <button
                  onClick={handleDelete}
                  className="w-9 h-9 border border-gray-200 rounded-full flex items-center justify-center text-muted hover:text-red-500 hover:border-red-300 transition-colors"
                >
                  <FiTrash2 size={15} />
                </button>
              </div>
            )}
          </div>

          {recipe.description && (
            <p className="text-muted text-sm leading-relaxed mb-4">{recipe.description}</p>
          )}

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="tag-amber">{recipe.cuisine}</span>
            <span className="tag-green">{recipe.difficulty}</span>
            <span className="flex items-center gap-1 text-xs text-muted border border-gray-100 px-3 py-1 rounded-full">
              <FiClock size={11} /> {recipe.cookingTime} min
            </span>
            <span className="flex items-center gap-1 text-xs text-muted border border-gray-100 px-3 py-1 rounded-full">
              <FiUsers size={11} /> {recipe.servings} servings
            </span>
            {recipe.tags?.map((t) => (
              <span key={t} className="text-xs text-muted bg-gray-50 px-3 py-1 rounded-full">#{t}</span>
            ))}
          </div>

          {/* Ingredients */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-5">
            <h2 className="font-serif text-lg font-semibold text-warm-dark mb-4 pb-3 border-b border-gray-50">
              Ingredients
            </h2>
            <div className="space-y-1">
              {recipe.ingredients?.map((ing, i) => (
                <div
                  key={i}
                  onClick={() => toggleIngredient(i)}
                  className={`flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0 cursor-pointer group transition-opacity ${
                    checkedIngredients.has(i) ? 'opacity-40' : ''
                  }`}
                >
                  <div className={`w-4 h-4 rounded flex-shrink-0 border transition-all flex items-center justify-center ${
                    checkedIngredients.has(i)
                      ? 'bg-accent-green border-accent-green'
                      : 'border-gray-300 group-hover:border-accent-green'
                  }`}>
                    {checkedIngredients.has(i) && (
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    )}
                  </div>
                  <span className="text-sm text-warm-dark flex-1">{ing.name}</span>
                  <span className="text-xs text-muted font-medium">{ing.quantity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <h2 className="font-serif text-lg font-semibold text-warm-dark mb-4 pb-3 border-b border-gray-50">
              Instructions
            </h2>
            <div className="space-y-5">
              {recipe.steps?.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent-green text-white text-sm font-medium flex items-center justify-center flex-shrink-0 mt-0.5">
                    {step.stepNumber}
                  </div>
                  <p className="text-sm text-warm-dark leading-relaxed pt-1">{step.instruction}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="bg-white border border-gray-100 rounded-2xl p-5 sticky top-24">
            <h3 className="font-serif text-base font-semibold text-warm-dark mb-4">Nutrition per serving</h3>
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { label: 'Calories', val: recipe.nutrition?.calories },
                { label: 'Protein', val: recipe.nutrition?.protein },
                { label: 'Carbs', val: recipe.nutrition?.carbs },
                { label: 'Fat', val: recipe.nutrition?.fat },
              ].map(({ label, val }) => (
                <div key={label} className="bg-cream rounded-xl p-3 text-center">
                  <div className="text-lg font-semibold text-accent-green">{val || '—'}</div>
                  <div className="text-xs text-muted mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            <button
              onClick={handleSave}
              className={`w-full py-3 rounded-full text-sm font-medium flex items-center justify-center gap-2 transition-all ${
                isSaved
                  ? 'bg-red-50 text-red-500 border border-red-200 hover:bg-red-100'
                  : 'bg-accent-green text-white hover:bg-green-800'
              }`}
            >
              <FiHeart size={15} fill={isSaved ? 'currentColor' : 'none'} />
              {isSaved ? 'Unsave Recipe' : 'Save Recipe'}
            </button>

            {recipe.createdBy?.name && (
              <p className="text-xs text-muted text-center mt-4">
                Recipe by <span className="font-medium text-warm-dark">{recipe.createdBy.name}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecipeDetail
