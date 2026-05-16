import { useState } from 'react'
import { FiPlus, FiTrash2 } from 'react-icons/fi'

const CUISINES = ['Indian','Italian','Mexican','Chinese','Thai','Mediterranean','American','Japanese','Other']
const DIFFICULTIES = ['Easy','Medium','Hard']

const RecipeForm = ({ initialData = {}, onSubmit, loading, submitLabel = 'Publish Recipe' }) => {
  const [form, setForm] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    cuisine: initialData.cuisine || 'Indian',
    difficulty: initialData.difficulty || 'Easy',
    cookingTime: initialData.cookingTime || '',
    servings: initialData.servings || 2,
    tags: initialData.tags?.join(', ') || '',
    ingredients: initialData.ingredients?.length
      ? initialData.ingredients
      : [{ name: '', quantity: '' }],
    steps: initialData.steps?.length
      ? initialData.steps
      : [{ stepNumber: 1, instruction: '' }],
    nutrition: initialData.nutrition || { calories: '', protein: '', carbs: '', fat: '' },
  })

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }))

  // Ingredients
  const addIngredient = () =>
    set('ingredients', [...form.ingredients, { name: '', quantity: '' }])
  const removeIngredient = (i) =>
    set('ingredients', form.ingredients.filter((_, idx) => idx !== i))
  const updateIngredient = (i, key, val) => {
    const updated = [...form.ingredients]
    updated[i][key] = val
    set('ingredients', updated)
  }

  // Steps
  const addStep = () =>
    set('steps', [...form.steps, { stepNumber: form.steps.length + 1, instruction: '' }])
  const removeStep = (i) =>
    set('steps', form.steps.filter((_, idx) => idx !== i).map((s, idx) => ({ ...s, stepNumber: idx + 1 })))
  const updateStep = (i, val) => {
    const updated = [...form.steps]
    updated[i].instruction = val
    set('steps', updated)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      cookingTime: Number(form.cookingTime),
      servings: Number(form.servings),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-warm-dark mb-1.5">Recipe Title *</label>
        <input
          className="input-field"
          placeholder="e.g. Grandma's Chicken Curry"
          value={form.title}
          onChange={(e) => set('title', e.target.value)}
          required
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-warm-dark mb-1.5">Description</label>
        <textarea
          className="input-field resize-none h-20"
          placeholder="A short description of your recipe..."
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
        />
      </div>

      {/* Row: Cuisine + Difficulty */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-warm-dark mb-1.5">Cuisine *</label>
          <select className="input-field" value={form.cuisine} onChange={(e) => set('cuisine', e.target.value)}>
            {CUISINES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-warm-dark mb-1.5">Difficulty</label>
          <select className="input-field" value={form.difficulty} onChange={(e) => set('difficulty', e.target.value)}>
            {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>

      {/* Row: Time + Servings */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-warm-dark mb-1.5">Cooking Time (mins) *</label>
          <input
            type="number" min="1" className="input-field"
            placeholder="30" value={form.cookingTime}
            onChange={(e) => set('cookingTime', e.target.value)} required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-warm-dark mb-1.5">Servings</label>
          <input
            type="number" min="1" className="input-field"
            placeholder="4" value={form.servings}
            onChange={(e) => set('servings', e.target.value)}
          />
        </div>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-medium text-warm-dark mb-1.5">Tags (comma separated)</label>
        <input
          className="input-field"
          placeholder="vegetarian, spicy, quick"
          value={form.tags}
          onChange={(e) => set('tags', e.target.value)}
        />
      </div>

      {/* Ingredients */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-warm-dark">Ingredients *</label>
          <button type="button" onClick={addIngredient} className="flex items-center gap-1 text-xs text-accent-green font-medium hover:underline">
            <FiPlus size={13} /> Add
          </button>
        </div>
        <div className="space-y-2">
          {form.ingredients.map((ing, i) => (
            <div key={i} className="flex gap-2">
              <input
                className="input-field flex-1"
                placeholder="Ingredient name"
                value={ing.name}
                onChange={(e) => updateIngredient(i, 'name', e.target.value)}
                required
              />
              <input
                className="input-field w-28"
                placeholder="Qty (e.g. 2 cups)"
                value={ing.quantity}
                onChange={(e) => updateIngredient(i, 'quantity', e.target.value)}
                required
              />
              {form.ingredients.length > 1 && (
                <button type="button" onClick={() => removeIngredient(i)} className="text-red-400 hover:text-red-600 px-1">
                  <FiTrash2 size={15} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-warm-dark">Instructions *</label>
          <button type="button" onClick={addStep} className="flex items-center gap-1 text-xs text-accent-green font-medium hover:underline">
            <FiPlus size={13} /> Add Step
          </button>
        </div>
        <div className="space-y-3">
          {form.steps.map((step, i) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="w-7 h-7 rounded-full bg-accent-green text-white text-xs font-medium flex items-center justify-center flex-shrink-0 mt-2.5">
                {step.stepNumber}
              </div>
              <textarea
                className="input-field flex-1 resize-none h-16"
                placeholder={`Step ${step.stepNumber} instructions...`}
                value={step.instruction}
                onChange={(e) => updateStep(i, e.target.value)}
                required
              />
              {form.steps.length > 1 && (
                <button type="button" onClick={() => removeStep(i)} className="text-red-400 hover:text-red-600 mt-2.5">
                  <FiTrash2 size={15} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Nutrition */}
      <div>
        <label className="block text-sm font-medium text-warm-dark mb-2">Nutrition (optional)</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {['calories','protein','carbs','fat'].map((key) => (
            <div key={key}>
              <label className="block text-xs text-muted mb-1 capitalize">{key}</label>
              <input
                className="input-field"
                placeholder={key === 'calories' ? '350' : '10g'}
                value={form.nutrition[key]}
                onChange={(e) => set('nutrition', { ...form.nutrition, [key]: e.target.value })}
              />
            </div>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary px-8 py-3 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}

export default RecipeForm
