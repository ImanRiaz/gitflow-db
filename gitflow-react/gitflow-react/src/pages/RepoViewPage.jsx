import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function RepoViewPage() {
  const navigate = useNavigate()

  const files = [
    { name: '📁 src', commit: 'Added components folder', updated: '2 hours ago', isDir: true },
    { name: '📁 public', commit: 'Added static assets', updated: '3 hours ago', isDir: true },
    { name: '📄 README.md', commit: 'Updated documentation', updated: '1 day ago', isDir: false, clickable: true },
    { name: '📄 schema.sql', commit: 'Created DB schema', updated: '2 days ago', isDir: false, clickable: true },
    { name: '📄 package.json', commit: 'Updated dependencies', updated: '2 days ago', isDir: false },
    { name: '📄 .gitignore', commit: 'Added env and node_modules', updated: '3 days ago', isDir: false }
  ]

  return (
    <div className="max-w-[960px] mx-auto px-6 pb-10 font-outfit">
      
      {/* Breadcrumb + Repository Info Block */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mt-5">
        <div>
          <div className="flex items-center gap-1.5 text-base font-bold text-gf-accent">
            <Link to="/profile" className="hover:underline">ahmad_dev</Link>
            <span className="text-gf-text3">/</span>
            <Link to="/repo" className="hover:underline font-extrabold text-gf-text">dbms-github-clone</Link>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            <span className="px-2 py-0.5 bg-gf-bg3 border border-gf-border rounded-full text-[10px] font-semibold text-gf-text2">dbms</span>
            <span className="px-2 py-0.5 bg-gf-bg3 border border-gf-border rounded-full text-[10px] font-semibold text-gf-text2">javascript</span>
            <span className="px-2 py-0.5 bg-gf-bg3 border border-gf-border rounded-full text-[10px] font-semibold text-gf-text2">github-clone</span>
          </div>
        </div>

        <div className="flex gap-1.5 select-none shrink-0 text-xs">
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gf-border rounded-gf bg-white hover:bg-gf-bg transition-colors font-bold text-gf-text">
            👁 Watch <span className="px-1.5 py-0.25 bg-gf-bg3 rounded-full text-[10px] font-extrabold">8</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gf-border rounded-gf bg-white hover:bg-gf-bg transition-colors font-bold text-gf-text">
            🍴 Fork <span className="px-1.5 py-0.25 bg-gf-bg3 rounded-full text-[10px] font-extrabold">3</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gf-border rounded-gf bg-white hover:bg-gf-bg transition-colors font-bold text-gf-text">
            ⭐ Star <span className="px-1.5 py-0.25 bg-gf-bg3 rounded-full text-[10px] font-extrabold">12</span>
          </button>
        </div>
      </div>

      {/* Main Files Table Card */}
      <div className="bg-white border border-gf-border rounded-gf-lg shadow-gf-sm overflow-hidden mt-4 transition-all duration-200 hover:shadow-gf-md">
        
        {/* Branch controls and Actions bar */}
        <div className="p-4 border-b border-gf-border2 flex items-center justify-between flex-wrap gap-3 select-none">
          <div className="flex gap-2 items-center text-xs">
            <button className="flex items-center gap-1.5 px-2.5 py-1.5 border border-gf-border rounded-gf bg-gf-bg hover:bg-gf-bg3 font-bold text-gf-text transition-colors">
              🌿 main <span className="text-[10px] text-gf-text3">▼</span>
            </button>
            <span className="text-gf-text2 font-semibold">
              <strong className="text-gf-text font-bold mr-0.5">47</strong> commits
            </span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => navigate('/editor')}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-gf-border rounded-gf bg-white hover:bg-gf-bg font-bold text-gf-text text-xs transition-all cursor-pointer"
            >
              ✏️ Edit File
            </button>
            <button 
              onClick={() => navigate('/upload')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-gf font-bold bg-gf-green-lt text-white hover:bg-gf-green text-xs transition-all cursor-pointer shadow-sm shadow-gf-green-lt/20"
            >
              + Add Files
            </button>
          </div>
        </div>

        {/* Latest Commit Bar */}
        <div className="px-4 py-3 bg-gf-bg border-b border-gf-border2 flex items-center gap-2 text-xs">
          <div className="w-5.5 h-5.5 rounded-full bg-gradient-to-br from-gf-green-lt to-gf-accent flex items-center justify-center text-white font-bold text-[9px] select-none">
            A
          </div>
          <span className="font-bold text-gf-text select-all">ahmad_dev</span>
          <span className="text-gf-text2 truncate max-w-[300px] md:max-w-md">Initial project structure and authentication module</span>
          <span className="ml-auto font-mono text-gf-text3 font-semibold shrink-0">a3f92c1 · 2 hours ago</span>
        </div>

        {/* File Browser Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gf-bg/60 text-left border-b border-gf-border select-none text-[10px] font-bold text-gf-text3 uppercase tracking-wider">
                <th className="py-2.5 px-4">Name</th>
                <th className="py-2.5 px-4">Last commit</th>
                <th className="py-2.5 px-4 text-right">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gf-border2">
              {files.map((file, i) => (
                <tr key={i} className="hover:bg-gf-bg/30 transition-colors duration-100 text-xs font-semibold text-gf-text">
                  <td className="py-3 px-4">
                    {file.clickable ? (
                      <Link 
                        to="/editor" 
                        className="text-gf-accent hover:underline decoration-none flex items-center gap-2"
                      >
                        {file.name}
                      </Link>
                    ) : (
                      <a href="#" onClick={(e) => { e.preventDefault(); alert(`Selected ${file.name}`); }} className="text-gf-text hover:underline flex items-center gap-2">
                        {file.name}
                      </a>
                    )}
                  </td>
                  <td className="py-3 px-4 text-gf-text2 font-medium truncate max-w-[200px] md:max-w-md">
                    {file.commit}
                  </td>
                  <td className="py-3 px-4 text-gf-text3 font-medium text-right whitespace-nowrap">
                    {file.updated}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  )
}
