import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { recipeService } from '../services/recipeService'
import RecipeForm from '../components/RecipeForm'
import Spinner from '../components/Spinner'

const EditRecipe = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await recipeService.getById(id)
        setRecipe(res.data.recipe)
      } catch {
        toast.error('Recipe not found')
        navigate('/')
      } finally {
        setFetching(false)
      }
    }
    fetch()
  }, [id])

  const handleSubmit = async (data) => {
    setLoading(true)
    try {
      await recipeService.update(id, data)
      toast.success('Recipe updated!')
      navigate(`/recipes/${id}`)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update recipe')
    } finally {
      setLoading(false)
    }
  }

  if (fetching) return <Spinner center />

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-warm-dark mb-1">Edit Recipe</h1>
        <p className="text-muted text-sm">Update your recipe details</p>
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl p-8">
        <RecipeForm
          initialData={recipe}
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Save Changes →"
        />
      </div>
    </div>
  )
}

export default EditRecipe
