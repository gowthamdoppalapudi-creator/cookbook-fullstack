import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { recipeService } from '../services/recipeService'
import RecipeForm from '../components/RecipeForm'

const CreateRecipe = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (data) => {
    setLoading(true)
    try {
      const res = await recipeService.create(data)
      toast.success('Recipe published!')
      navigate(`/recipes/${res.data.recipe._id}`)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create recipe')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-warm-dark mb-1">Create a Recipe</h1>
        <p className="text-muted text-sm">Share your culinary creation with the community</p>
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl p-8">
        <RecipeForm onSubmit={handleSubmit} loading={loading} submitLabel="Publish Recipe →" />
      </div>
    </div>
  )
}

export default CreateRecipe
