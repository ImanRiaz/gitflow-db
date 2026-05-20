import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function ProfilePage() {
  const navigate = useNavigate()
  
  // Heatmap block generation
  const [heatmapCells, setHeatmapCells] = useState([])
  useEffect(() => {
    const levels = ['', 'hm-l1', 'hm-l2', 'hm-l3', 'hm-l4']
    const cells = []
    for (let i = 0; i < 364; i++) {
      const r = Math.random()
      let lvl = ''
      if (r > 0.6) {
        lvl = levels[Math.floor(r * 4) + 1] || 'hm-l4'
      }
      cells.push(lvl)
    }
    setHeatmapCells(cells)
  }, [])

  return (
    <div className="max-w-[960px] mx-auto px-6 pb-10 font-outfit">
      
      {/* Profile Header Banner Block */}
      <div className="bg-white border border-gf-border rounded-gf-lg shadow-gf-sm overflow-hidden mt-5 transition-all duration-300 hover:shadow-gf-md">
        <div className="h-32 bg-gradient-to-r from-gf-green to-gf-accent via-purple-600 relative animate-pulse-slow">
          {/* Subtle background graphics */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        </div>
        <div className="px-6 pb-5 relative flex flex-col md:flex-row md:items-end justify-between">
          <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-10 md:-mt-12 z-10">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gf-green-lt to-gf-accent flex items-center justify-center text-white text-3xl font-extrabold border-4 border-white shadow-gf-md select-none">
              A
            </div>
            <div className="mb-1">
              <h2 className="text-xl font-extrabold text-gf-text">Ahmad Khan</h2>
              <p className="font-mono text-xs text-gf-text3">@ahmad_dev</p>
            </div>
          </div>
          <div className="flex gap-2 mt-4 md:mt-0">
            <button className="px-3.5 py-1.5 border border-gf-border rounded-gf font-outfit text-xs font-semibold text-gf-text bg-white hover:bg-gf-bg border-gf-border transition-all duration-150 cursor-pointer">
              ✏️ Edit Profile
            </button>
            <button 
              onClick={() => navigate('/create')}
              className="px-3.5 py-1.5 rounded-gf font-outfit text-xs font-semibold bg-gf-green-lt text-white hover:bg-gf-green transition-all duration-150 cursor-pointer"
            >
              + New Repo
            </button>
          </div>
        </div>

        <div className="px-6 pb-5 border-t border-gf-border2 pt-4">
          <p className="text-xs text-gf-text2 leading-relaxed max-w-2xl font-medium">
            Full-stack developer | DBMS enthusiast | Building cool stuff with Python &amp; React ☕
          </p>
          <div className="flex flex-wrap gap-4 mt-3 text-xs text-gf-text3 select-all">
            <span className="flex items-center gap-1">🏢 CS Department, University</span>
            <span className="flex items-center gap-1">📍 Lahore, Pakistan</span>
            <span className="flex items-center gap-1">🔗 <a href="#" className="text-gf-accent hover:underline">ahmad.dev</a></span>
            <span className="flex items-center gap-1">📅 Joined March 2024</span>
          </div>
          <div className="flex gap-4 mt-4 border-t border-gf-border2 pt-3 text-xs font-medium text-gf-text2 select-none">
            <div><strong className="text-gf-text mr-0.5">218</strong> followers</div>
            <div><strong className="text-gf-text mr-0.5">94</strong> following</div>
            <div><strong className="text-gf-text mr-0.5">14</strong> repositories</div>
          </div>
        </div>
      </div>

      {/* Languages & Heatmap */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        
        {/* Languages Card */}
        <div className="bg-white border border-gf-border rounded-gf-lg shadow-gf-sm overflow-hidden transition-all duration-200 hover:shadow-gf-md">
          <div className="p-4 border-b border-gf-border2 flex items-center justify-between">
            <span className="text-xs font-bold text-gf-text uppercase tracking-wider">Languages</span>
          </div>
          <div className="p-5 select-none">
            <div className="lang-bar">
              <div className="lang-seg" style={{ width: '40%', backgroundColor: '#f7df1e' }}></div>
              <div className="lang-seg" style={{ width: '25%', backgroundColor: '#3178c6' }}></div>
              <div className="lang-seg" style={{ width: '20%', backgroundColor: '#e34c26' }}></div>
              <div className="lang-seg" style={{ width: '15%', backgroundColor: '#2ea043' }}></div>
            </div>
            <div className="flex flex-wrap gap-3.5 mt-3.5">
              <div className="flex items-center gap-1 text-xs text-gf-text2 font-semibold">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#f7df1e' }}></div>JavaScript 40%
              </div>
              <div className="flex items-center gap-1 text-xs text-gf-text2 font-semibold">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#3178c6' }}></div>TypeScript 25%
              </div>
              <div className="flex items-center gap-1 text-xs text-gf-text2 font-semibold">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#e34c26' }}></div>HTML 20%
              </div>
              <div className="flex items-center gap-1 text-xs text-gf-text2 font-semibold">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#2ea043' }}></div>Python 15%
              </div>
            </div>
          </div>
        </div>

        {/* Heatmap Card */}
        <div className="bg-white border border-gf-border rounded-gf-lg shadow-gf-sm overflow-hidden transition-all duration-200 hover:shadow-gf-md">
          <div className="p-4 border-b border-gf-border2">
            <span className="text-xs font-bold text-gf-text uppercase tracking-wider">Contribution Streak</span>
          </div>
          <div className="p-4">
            <div className="text-[11px] font-medium text-gf-text3 mb-2">
              347 contributions in the last year
            </div>
            <div className="heatmap select-none">
              {heatmapCells.map((lvl, idx) => (
                <div key={idx} className={`hm-cell ${lvl}`} />
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Repositories */}
      <div className="bg-white border border-gf-border rounded-gf-lg shadow-gf-sm mt-4 overflow-hidden transition-all duration-200 hover:shadow-gf-md">
        <div className="p-4 border-b border-gf-border2 flex items-center justify-between">
          <span className="text-xs font-bold text-gf-text uppercase tracking-wider">Repositories</span>
          <button 
            onClick={() => navigate('/create')}
            className="px-2.5 py-1 text-xs font-bold text-white bg-gf-green-lt hover:bg-gf-green rounded-gf transition-all duration-150 cursor-pointer"
          >
            + New
          </button>
        </div>
        <div className="divide-y divide-gf-border2">
          
          <div className="p-5 flex items-center justify-between hover:bg-gf-bg/30 transition-colors duration-100">
            <div>
              <Link to="/repo" className="text-gf-accent font-bold text-sm hover:underline decoration-none flex items-center gap-1.5">
                dbms-github-clone
                <span className="text-[9px] font-extrabold bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full uppercase select-none">Private</span>
              </Link>
              <p className="text-xs text-gf-text3 mt-1 font-medium">
                A GitHub-like app with full CRUD — DBMS course project
              </p>
              <div className="flex gap-4 mt-2.5 text-xs text-gf-text3 font-medium select-none">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#f7df1e' }}></span>
                  JavaScript
                </span>
                <span>⭐ 12</span>
                <span>🍴 3</span>
                <span>Updated 2h ago</span>
              </div>
            </div>
            <button className="px-3 py-1 border border-gf-border rounded-gf font-outfit text-xs font-bold text-gf-text bg-white hover:bg-gf-bg transition-colors duration-100 cursor-pointer">
              ⭐ Star
            </button>
          </div>

          <div className="p-5 flex items-center justify-between hover:bg-gf-bg/30 transition-colors duration-100">
            <div>
              <Link to="/repo" className="text-gf-accent font-bold text-sm hover:underline decoration-none flex items-center gap-1.5">
                portfolio-v2
                <span className="text-[9px] font-extrabold bg-gf-green-pale text-gf-green px-1.5 py-0.5 rounded-full uppercase select-none">Public</span>
              </Link>
              <p className="text-xs text-gf-text3 mt-1 font-medium">
                Personal portfolio built with React and Framer Motion
              </p>
              <div className="flex gap-4 mt-2.5 text-xs text-gf-text3 font-medium select-none">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#3178c6' }}></span>
                  TypeScript
                </span>
                <span>⭐ 45</span>
                <span>🍴 11</span>
                <span>Updated 3d ago</span>
              </div>
            </div>
            <button className="px-3 py-1 border border-gf-border rounded-gf font-outfit text-xs font-bold text-gf-text bg-white hover:bg-gf-bg transition-colors duration-100 cursor-pointer">
              ⭐ Star
            </button>
          </div>

        </div>
      </div>

    </div>
  )
}
