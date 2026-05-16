import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { toast } from 'react-toastify'
import {
  FiMenu, FiX, FiUser, FiLogOut, FiBookOpen,
  FiHeart, FiPlusCircle, FiSun, FiMoon
} from 'react-icons/fi'

const Logo = () => (
  <Link to="/" className="flex items-center gap-2.5 group">
    <div className="relative w-9 h-9">
      {/* Plate */}
      <div className="w-9 h-9 rounded-full bg-accent-green flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200">
        {/* Fork + knife SVG */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/>
          <path d="M7 2v20"/>
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
        </svg>
      </div>
      {/* Small dot accent */}
      <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-accent-amber rounded-full border-2 border-white dark:border-gray-950" />
    </div>
    <div className="flex flex-col leading-none">
      <span className="font-serif text-lg font-semibold text-warm-dark dark:text-gray-100 tracking-tight">CookBook</span>
      <span className="text-[10px] text-muted dark:text-gray-500 font-sans tracking-widest uppercase">Kitchen Assistant</span>
    </div>
  </Link>
)

const Navbar = () => {
  const { user, logout } = useAuth()
  const { dark, toggle } = useTheme()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/')
    setDropdownOpen(false)
  }

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-accent-green'
        : 'text-muted dark:text-gray-400 hover:text-warm-dark dark:hover:text-gray-100'
    }`

  return (
    <nav className="sticky top-0 z-50 bg-cream dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 px-4 md:px-8 py-3 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Logo />

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={navLinkClass}>Discover</NavLink>
          {user && (
            <>
              <NavLink to="/favorites" className={navLinkClass}>Saved</NavLink>
              <NavLink to="/my-recipes" className={navLinkClass}>My Recipes</NavLink>
            </>
          )}
        </div>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center gap-3">
          {/* Dark mode toggle */}
          <button
            onClick={toggle}
            className="w-9 h-9 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-muted dark:text-gray-400 hover:text-accent-green hover:border-accent-green transition-all duration-200"
            title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <FiSun size={15} /> : <FiMoon size={15} />}
          </button>

          {user ? (
            <>
              <Link to="/create" className="btn-primary flex items-center gap-1.5">
                <FiPlusCircle size={15} /> New Recipe
              </Link>
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-full border border-gray-200 dark:border-gray-700 hover:border-accent-green transition-colors text-sm font-medium text-warm-dark dark:text-gray-200"
                >
                  <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center text-accent-green text-xs font-semibold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  {user.name?.split(' ')[0]}
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-lg py-1 z-50">
                    <Link to="/profile" onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-warm-dark dark:text-gray-200 hover:bg-cream dark:hover:bg-gray-800 transition-colors">
                      <FiUser size={14} /> Profile
                    </Link>
                    <Link to="/my-recipes" onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-warm-dark dark:text-gray-200 hover:bg-cream dark:hover:bg-gray-800 transition-colors">
                      <FiBookOpen size={14} /> My Recipes
                    </Link>
                    <Link to="/favorites" onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-warm-dark dark:text-gray-200 hover:bg-cream dark:hover:bg-gray-800 transition-colors">
                      <FiHeart size={14} /> Saved
                    </Link>
                    <hr className="my-1 border-gray-100 dark:border-gray-800" />
                    <button onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors w-full text-left">
                      <FiLogOut size={14} /> Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-outline">Sign In</Link>
              <Link to="/register" className="btn-primary">Get Started</Link>
            </>
          )}
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggle}
            className="w-9 h-9 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-muted dark:text-gray-400"
          >
            {dark ? <FiSun size={15} /> : <FiMoon size={15} />}
          </button>
          <button className="text-warm-dark dark:text-gray-200" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-3 pb-3 border-t border-gray-100 dark:border-gray-800 pt-3 flex flex-col gap-3 px-2">
          <NavLink to="/" className={navLinkClass} onClick={() => setMenuOpen(false)}>Discover</NavLink>
          {user ? (
            <>
              <NavLink to="/favorites" className={navLinkClass} onClick={() => setMenuOpen(false)}>Saved</NavLink>
              <NavLink to="/my-recipes" className={navLinkClass} onClick={() => setMenuOpen(false)}>My Recipes</NavLink>
              <NavLink to="/create" className={navLinkClass} onClick={() => setMenuOpen(false)}>+ New Recipe</NavLink>
              <NavLink to="/profile" className={navLinkClass} onClick={() => setMenuOpen(false)}>Profile</NavLink>
              <button onClick={handleLogout} className="text-left text-sm text-red-500">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-muted dark:text-gray-400">Sign In</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-accent-green">Get Started</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar
