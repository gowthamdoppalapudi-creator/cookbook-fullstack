import { Link } from 'react-router-dom'
import { FiClock, FiUsers, FiHeart } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

const CUISINE_EMOJIS = {
  Indian:'🍛', Italian:'🍝', Mexican:'🌮', Chinese:'🥢',
  Thai:'🌿', Mediterranean:'🫒', American:'🍔', Japanese:'🍱', Other:'🍽️',
}

const BG_COLORS = {
  Indian:'linear-gradient(135deg,#FEF3C7,#FDE68A)',
  Italian:'linear-gradient(135deg,#FEE2E2,#FECACA)',
  Mexican:'linear-gradient(135deg,#DCFCE7,#BBF7D0)',
  Chinese:'linear-gradient(135deg,#FFE4E6,#FECDD3)',
  Thai:'linear-gradient(135deg,#CCFBF1,#99F6E4)',
  Mediterranean:'linear-gradient(135deg,#DBEAFE,#BFDBFE)',
  American:'linear-gradient(135deg,#FEF9C3,#FEF08A)',
  Japanese:'linear-gradient(135deg,#FCE7F3,#FBCFE8)',
  Other:'linear-gradient(135deg,#F3F4F6,#E5E7EB)',
}

const RecipeCard = ({ recipe, isSaved, onSave }) => {
  const { dark } = useTheme()
  const emoji = CUISINE_EMOJIS[recipe.cuisine] || '🍽️'
  const bg = BG_COLORS[recipe.cuisine] || BG_COLORS.Other

  return (
    <div style={{
      background: dark ? '#1E1B17' : '#fff',
      border: `1px solid ${dark ? '#2E2A26' : '#F3F4F6'}`,
      borderRadius: '1rem',
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'transform 0.2s, box-shadow 0.2s',
      position: 'relative',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-3px)'
      e.currentTarget.style.boxShadow = dark
        ? '0 8px 30px rgba(0,0,0,0.5)'
        : '0 8px 30px rgba(28,24,20,0.1)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.boxShadow = 'none'
    }}>
      {/* Image area */}
      <Link to={`/recipes/${recipe._id}`}>
        <div style={{
          height: '175px',
          background: bg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '4rem',
          position: 'relative',
        }}>
          {emoji}
        </div>
      </Link>

      {/* Save button */}
      <button
        onClick={(e) => { e.preventDefault(); onSave && onSave(recipe._id) }}
        style={{
          position: 'absolute',
          top: '148px',
          right: '14px',
          width: '34px',
          height: '34px',
          borderRadius: '50%',
          background: '#fff',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
          color: isSaved ? '#EF4444' : '#9A9189',
          transition: 'all 0.2s',
          zIndex: 2,
        }}
      >
        <FiHeart size={14} fill={isSaved ? 'currentColor' : 'none'} />
      </button>

      {/* Body */}
      <Link to={`/recipes/${recipe._id}`} style={{ textDecoration: 'none' }}>
        <div style={{ padding: '1rem 1.1rem 1.1rem', paddingTop: '1.2rem' }}>
          {/* Tags row */}
          <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{
              fontSize: '0.7rem', fontWeight: 500,
              padding: '0.2rem 0.6rem', borderRadius: '100px',
              background: dark ? 'rgba(212,130,26,0.2)' : '#FEF3C7',
              color: dark ? '#F6C768' : '#92400E',
            }}>{recipe.cuisine}</span>
            <span style={{
              fontSize: '0.7rem', fontWeight: 500,
              padding: '0.2rem 0.6rem', borderRadius: '100px',
              background: recipe.difficulty === 'Easy'
                ? (dark ? 'rgba(45,106,79,0.25)' : '#DCFCE7')
                : recipe.difficulty === 'Hard'
                  ? (dark ? 'rgba(239,68,68,0.2)' : '#FEE2E2')
                  : (dark ? 'rgba(234,179,8,0.2)' : '#FEF9C3'),
              color: recipe.difficulty === 'Easy'
                ? (dark ? '#6FCF97' : '#166534')
                : recipe.difficulty === 'Hard'
                  ? (dark ? '#FCA5A5' : '#991B1B')
                  : (dark ? '#FDE68A' : '#854D0E'),
            }}>{recipe.difficulty}</span>
          </div>

          {/* Title */}
          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '1rem',
            fontWeight: 600,
            color: dark ? '#F0EDE8' : '#1C1814',
            marginBottom: '0.5rem',
            lineHeight: 1.35,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>{recipe.title}</h3>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span style={{ fontSize: '0.78rem', color: dark ? '#6B6460' : '#9A9189', display: 'flex', alignItems: 'center', gap: '3px' }}>
              <FiClock size={11} /> {recipe.cookingTime} min
            </span>
            <span style={{ fontSize: '0.78rem', color: dark ? '#6B6460' : '#9A9189', display: 'flex', alignItems: 'center', gap: '3px' }}>
              <FiUsers size={11} /> {recipe.servings} servings
            </span>
          </div>

          {recipe.createdBy?.name && (
            <p style={{
              fontSize: '0.72rem',
              color: dark ? '#4A4540' : '#C8C3BC',
              marginTop: '0.5rem',
              paddingTop: '0.5rem',
              borderTop: `1px solid ${dark ? '#2E2A26' : '#F9FAFB'}`,
            }}>by {recipe.createdBy.name}</p>
          )}
        </div>
      </Link>
    </div>
  )
}

export default RecipeCard
