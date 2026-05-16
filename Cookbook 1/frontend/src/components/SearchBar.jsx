import { useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

// These values must exactly match tags stored in DB
const QUICK_TAGS = [
  { label: '🥗 Vegetarian', value: 'vegetarian' },
  { label: '🍝 Pasta',      value: 'pasta' },
  { label: '🍛 Indian',     value: 'Indian' },
  { label: '⚡ Quick meals', value: 'quick' },
  { label: '🍗 Chicken',    value: 'chicken' },
  { label: '🌱 Vegan',      value: 'vegan' },
]

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('')
  const { dark } = useTheme()

  const D = {
    bg:          dark ? '#141210' : '#FDFAF5',
    text:        dark ? '#F0EDE8' : '#1C1814',
    muted:       dark ? '#9A9189' : '#7A6F65',
    inputBg:     dark ? '#1E1B17' : '#fff',
    inputBorder: dark ? '#3A3530' : '#E5E7EB',
    tagBorder:   dark ? '#3A3530' : '#E5E7EB',
    tagText:     dark ? '#9A9189' : '#7A6F65',
    badgeBg:     dark ? 'rgba(45,106,79,0.25)' : '#EAF3DE',
    badgeText:   dark ? '#6FCF97' : '#2D6A4F',
    badgeBorder: dark ? 'rgba(45,106,79,0.4)' : 'none',
  }

  const handleSubmit = (e) => { e.preventDefault(); onSearch(query) }
  const handleQuick  = (val) => { setQuery(val); onSearch(val) }

  return (
    <div style={{ textAlign:'center', padding:'3.5rem 1rem 2rem', maxWidth:'680px', margin:'0 auto' }}>

      <div style={{ display:'inline-block', background:D.badgeBg, color:D.badgeText,
        fontSize:'0.72rem', fontWeight:500, padding:'0.35rem 1rem', borderRadius:'100px',
        marginBottom:'1.25rem', border:`1px solid ${D.badgeBorder}`, letterSpacing:'0.5px' }}>
        ✦ Your virtual kitchen companion
      </div>

      <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(2rem,5vw,3rem)',
        fontWeight:600, lineHeight:1.2, marginBottom:'1rem', color:D.text }}>
        Cook something{' '}
        <em style={{ color:'#2D6A4F', fontStyle:'italic' }}>wonderful</em>{' '}
        tonight
      </h1>

      <p style={{ color:D.muted, fontSize:'0.9375rem', lineHeight:1.7,
        marginBottom:'2rem', fontWeight:300 }}>
        Search by dish name, ingredient, or cuisine — find recipes that match what you have at home.
      </p>

      <form onSubmit={handleSubmit} style={{ display:'flex', background:D.inputBg,
        border:`1px solid ${D.inputBorder}`, borderRadius:'100px', overflow:'hidden',
        boxShadow: dark ? '0 4px 20px rgba(0,0,0,0.4)' : '0 4px 20px rgba(28,24,20,0.08)',
        maxWidth:'520px', margin:'0 auto 1.25rem' }}>
        <div style={{ display:'flex', alignItems:'center', paddingLeft:'1rem', color: dark ? '#5A5248' : '#9CA3AF' }}>
          <FiSearch size={17} />
        </div>
        <input type="text" value={query} onChange={e => setQuery(e.target.value)}
          placeholder="Search recipes or ingredients..."
          style={{ flex:1, padding:'0.875rem 0.75rem', fontSize:'0.9375rem',
            background:'transparent', border:'none', outline:'none',
            color:D.text, fontFamily:"'DM Sans',sans-serif" }} />
        <button type="submit" style={{ background:'#2D6A4F', color:'#fff', border:'none',
          padding:'0.875rem 1.5rem', fontSize:'0.875rem', fontWeight:500, cursor:'pointer',
          borderRadius:'0 100px 100px 0', fontFamily:"'DM Sans',sans-serif" }}>
          Search
        </button>
      </form>

      <div style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem', justifyContent:'center' }}>
        {QUICK_TAGS.map(tag => (
          <button key={tag.value} onClick={() => handleQuick(tag.value)}
            style={{ fontSize:'0.8rem', color:D.tagText, border:`1px solid ${D.tagBorder}`,
              padding:'0.3rem 0.9rem', borderRadius:'100px', background:'transparent',
              cursor:'pointer', fontFamily:"'DM Sans',sans-serif", transition:'all 0.2s' }}
            onMouseEnter={e => { e.target.style.borderColor='#2D6A4F'; e.target.style.color='#2D6A4F' }}
            onMouseLeave={e => { e.target.style.borderColor=D.tagBorder; e.target.style.color=D.tagText }}>
            {tag.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default SearchBar
