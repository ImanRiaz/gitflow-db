import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()

  return (
    <nav className="bg-white border-b border-gf-border sticky top-0 z-50 px-6 flex items-center gap-4 h-14 shadow-gf-sm">
      <Link to="/" className="font-playfair text-xl text-gf-green flex items-center gap-2 font-bold decoration-none select-none">
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M8 12h8M12 8v8"/>
        </svg>
        GitFlow
      </Link>
      
      <div className="flex-1 max-w-[340px] relative hidden sm:block">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gf-text3 w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <input 
          type="text" 
          placeholder="Search repos, users…" 
          className="w-full bg-gf-bg border border-gf-border rounded-gf py-1.5 pl-9 pr-3 font-outfit text-xs text-gf-text transition-all duration-200 focus:outline-none focus:border-gf-accent focus:bg-white focus:ring-2 focus:ring-gf-accent/10"
        />
      </div>

      <div className="flex gap-1 items-center ml-2">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `text-gf-text2 hover:bg-gf-bg hover:text-gf-text px-3 py-1.5 rounded-gf text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 ${
              isActive ? 'bg-gf-green-pale text-gf-green' : ''
            }`
          }
        >
          🏠 Home
        </NavLink>
        <NavLink 
          to="/editor" 
          className={({ isActive }) => 
            `text-gf-text2 hover:bg-gf-bg hover:text-gf-text px-3 py-1.5 rounded-gf text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 ${
              isActive ? 'bg-gf-green-pale text-gf-green' : ''
            }`
          }
        >
          ✏️ Editor
        </NavLink>
        <NavLink 
          to="/create" 
          className={({ isActive }) => 
            `text-gf-text2 hover:bg-gf-bg hover:text-gf-text px-3 py-1.5 rounded-gf text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 ${
              isActive ? 'bg-gf-green-pale text-gf-green' : ''
            }`
          }
        >
          ＋ New Repo
        </NavLink>
        <NavLink 
          to="/upload" 
          className={({ isActive }) => 
            `text-gf-text2 hover:bg-gf-bg hover:text-gf-text px-3 py-1.5 rounded-gf text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 ${
              isActive ? 'bg-gf-green-pale text-gf-green' : ''
            }`
          }
        >
          ↑ Upload
        </NavLink>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button 
          onClick={() => navigate('/editor')}
          className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-gf font-outfit text-xs font-bold border-1.5 border-[#ffc107] bg-[#fff8e1] text-[#856404] hover:bg-[#ffc107] hover:text-neutral-800 transition-all duration-150 shadow-sm hover:shadow-[#ffc107]/20"
          title="Open any file from your computer (Ctrl+O)"
        >
          📂 Open File
        </button>
        <button 
          onClick={() => navigate('/create')}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-gf font-outfit text-xs font-bold bg-gf-green-lt text-white hover:bg-gf-green transition-all duration-150 shadow-sm shadow-gf-green-lt/20"
        >
          + New
        </button>
        <div 
          onClick={() => navigate('/profile')}
          className="w-8 h-8 rounded-full bg-gradient-to-br from-gf-green-lt to-gf-accent flex items-center justify-center text-white font-bold text-xs cursor-pointer border-2 border-gf-border hover:scale-105 active:scale-95 transition-transform duration-100 select-none"
          title="Profile"
        >
          AK
        </div>
      </div>
    </nav>
  )
}
