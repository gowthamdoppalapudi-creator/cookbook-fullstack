import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { recipeService, favoriteService } from '../services/recipeService'
import SearchBar from '../components/SearchBar'
import RecipeCard from '../components/RecipeCard'
import Spinner from '../components/Spinner'

const CUISINES = ['All', 'Indian', 'Italian', 'Mexican', 'Chinese', 'Thai', 'American', 'Japanese']
const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard']

const Home = () => {
  const { user } = useAuth()
  const { dark } = useTheme()
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [savedIds, setSavedIds] = useState(new Set())
  const [search, setSearch] = useState('')
  const [cuisine, setCuisine] = useState('All')
  const [difficulty, setDifficulty] = useState('All')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => { fetchRecipes() }, [search, cuisine, difficulty, page])
  useEffect(() => { if (user) fetchFavorites() }, [user])

  const fetchRecipes = async () => {
    setLoading(true)
    try {
      const params = { page, limit: 9 }
      if (search) params.search = search
      if (cuisine !== 'All') params.cuisine = cuisine
      if (difficulty !== 'All') params.difficulty = difficulty
      const res = await recipeService.getAll(params)
      setRecipes(res.data.recipes)
      setTotalPages(res.data.pages)
    } catch { toast.error('Failed to load recipes') }
    finally { setLoading(false) }
  }

  const fetchFavorites = async () => {
    try {
      const res = await favoriteService.getAll()
      setSavedIds(new Set(res.data.favorites.map((r) => r._id)))
    } catch {}
  }

  const handleSearch = (q) => { setSearch(q); setPage(1) }

  const handleSave = async (id) => {
    if (!user) return toast.info('Please sign in to save recipes')
    try {
      if (savedIds.has(id)) {
        await favoriteService.remove(id)
        setSavedIds((prev) => { const s = new Set(prev); s.delete(id); return s })
        toast.success('Removed from saved')
      } else {
        await favoriteService.add(id)
        setSavedIds((prev) => new Set([...prev, id]))
        toast.success('Saved!')
      }
    } catch (err) { toast.error(err.response?.data?.message || 'Something went wrong') }
  }

  const filterBtnStyle = (active) => ({
    fontSize: '0.75rem',
    padding: '0.35rem 0.9rem',
    borderRadius: '100px',
    border: `1px solid ${active ? '#2D6A4F' : dark ? '#3A3530' : '#E5E7EB'}`,
    background: active ? '#2D6A4F' : 'transparent',
    color: active ? '#fff' : dark ? '#9A9189' : '#7A6F65',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: active ? 500 : 400,
    transition: 'all 0.2s',
  })

  const diffBtnStyle = (active) => ({
    fontSize: '0.75rem',
    padding: '0.35rem 0.9rem',
    borderRadius: '100px',
    border: `1px solid ${active ? '#1C1814' : dark ? '#3A3530' : '#E5E7EB'}`,
    background: active ? (dark ? '#F0EDE8' : '#1C1814') : 'transparent',
    color: active ? (dark ? '#1C1814' : '#fff') : dark ? '#9A9189' : '#7A6F65',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
    transition: 'all 0.2s',
  })

  return (
    <div style={{ minHeight: '100vh' }}>
      <SearchBar onSearch={handleSearch} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1rem 4rem' }}>
        {/* Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', flex: 1 }}>
            {CUISINES.map((c) => (
              <button key={c} style={filterBtnStyle(cuisine === c)}
                onClick={() => { setCuisine(c); setPage(1) }}>{c}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {DIFFICULTIES.map((d) => (
              <button key={d} style={diffBtnStyle(difficulty === d)}
                onClick={() => { setDifficulty(d); setPage(1) }}>{d}</button>
            ))}
          </div>
        </div>

        {/* Section title */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '1.4rem',
            fontWeight: 600,
            color: dark ? '#F0EDE8' : '#1C1814',
          }}>
            {search ? `Results for "${search}"` : 'Trending Recipes'}
          </h2>
          {search && (
            <button onClick={() => handleSearch('')}
              style={{ fontSize: '0.8rem', color: dark ? '#9A9189' : '#7A6F65', background: 'none', border: 'none', cursor: 'pointer' }}>
              Clear ×
            </button>
          )}
        </div>

        {loading ? (
          <Spinner center />
        ) : recipes.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem 2rem', color: dark ? '#9A9189' : '#7A6F65' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🍽️</div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', color: dark ? '#F0EDE8' : '#1C1814', marginBottom: '0.5rem' }}>
              No recipes found
            </p>
            <p style={{ fontSize: '0.875rem' }}>Try a different search or filter</p>
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
              {recipes.map((r) => (
                <RecipeCard key={r._id} recipe={r} isSaved={savedIds.has(r._id)} onSave={handleSave} />
              ))}
            </div>

            {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2.5rem' }}>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button key={p} onClick={() => setPage(p)} style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: page === p ? '#2D6A4F' : 'transparent',
                    color: page === p ? '#fff' : dark ? '#9A9189' : '#7A6F65',
                    border: `1px solid ${page === p ? '#2D6A4F' : dark ? '#3A3530' : '#E5E7EB'}`,
                    cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500,
                  }}>{p}</button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Home
