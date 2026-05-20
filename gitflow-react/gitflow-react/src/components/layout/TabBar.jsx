import React from 'react'
import { NavLink } from 'react-router-dom'

export default function TabBar() {
  const tabs = [
    { label: '① Sign In', path: '/signin' },
    { label: '② Sign Up', path: '/signup' },
    { label: '③ Main Feed', path: '/' },
    { label: '④ Profile', path: '/profile' },
    { label: '⑤ Repo View', path: '/repo' },
    { label: '⑥ Text Editor', path: '/editor' },
    { label: '⑦ Create Repo', path: '/create' },
    { label: '⑧ Upload', path: '/upload' }
  ]

  return (
    <div className="flex gap-0.5 bg-gf-bg border border-gf-border rounded-gf-lg p-1 my-5 mx-auto max-w-[960px] select-none overflow-x-auto scrollbar-thin">
      {tabs.map((tab) => (
        <NavLink
          key={tab.path}
          to={tab.path}
          className={({ isActive }) => 
            `flex-1 min-w-[90px] py-2 px-1 rounded-gf border-none bg-none font-outfit text-[11px] font-semibold text-gf-text2 cursor-pointer transition-all duration-150 whitespace-nowrap flex items-center justify-center gap-1 hover:text-gf-text hover:bg-white/60 ${
              isActive ? 'bg-white text-gf-green shadow-gf-sm hover:bg-white' : ''
            }`
          }
        >
          {tab.label}
        </NavLink>
      ))}
    </div>
  )
}
