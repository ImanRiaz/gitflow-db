import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function CreateRepoPage() {
  const navigate = useNavigate()
  
  const [repoName, setRepoName] = useState('')
  const [description, setDescription] = useState('')
  const [isPublic, setIsPublic] = useState(true)
  const [addReadme, setAddReadme] = useState(true)
  const [addGitignore, setAddGitignore] = useState(false)
  const [license, setLicense] = useState('None')

  const handleCreate = (e) => {
    e.preventDefault()
    if (!repoName) {
      alert('Please enter a repository name')
      return
    }
    alert(`Repository "${repoName}" created successfully!`)
    navigate('/repo')
  }

  const handleRename = () => {
    const name = prompt('Enter new name for repository:', repoName || 'my-awesome-project')
    if (name) {
      setRepoName(name)
      alert(`Repository renamed to "${name}"`)
    }
  }

  const handleDelete = () => {
    if (confirm('Are you absolutely sure you want to delete this repository? This operation is permanent.')) {
      alert('Repository deleted.')
      navigate('/')
    }
  }

  return (
    <div className="max-w-[680px] mx-auto px-6 pb-10 font-outfit">
      <h2 className="text-lg font-bold text-gf-text mt-5">Create a new repository</h2>
      <p className="text-xs text-gf-text3 mt-1 mb-4 select-none">
        A repository contains all your project's files, revision history, and collaborator discussion.
      </p>

      <form onSubmit={handleCreate} className="bg-white border border-gf-border rounded-gf-lg shadow-gf-sm overflow-hidden p-5 transition-all duration-200 hover:shadow-gf-md">
        
        {/* Owner & Repo Name */}
        <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-4 mb-4">
          <div className="flex flex-col gap-1.5 select-none">
            <label className="text-xs font-bold text-gf-text">Owner</label>
            <select className="border border-gf-border rounded-gf py-2 px-3 font-outfit text-xs text-gf-text bg-white w-full cursor-pointer focus:outline-none focus:border-gf-accent">
              <option>ahmad_dev</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gf-text">Repository name</label>
            <input 
              type="text" 
              required
              value={repoName}
              onChange={(e) => setRepoName(e.target.value.replace(/\s+/g, '-'))}
              placeholder="my-awesome-project" 
              className="border border-gf-border rounded-gf py-2 px-3 font-outfit text-xs text-gf-text bg-white w-full transition-all duration-200 focus:outline-none focus:border-gf-accent"
            />
            {repoName && (
              <div className="text-[11px] text-gf-green font-semibold mt-0.5">
                ✓ gitflow.io/ahmad_dev/{repoName} is available
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1.5 mb-4">
          <label className="text-xs font-bold text-gf-text">
            Description <span className="text-gf-text3 font-medium">(optional)</span>
          </label>
          <input 
            type="text" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description of your project…" 
            className="border border-gf-border rounded-gf py-2 px-3 font-outfit text-xs text-gf-text bg-white w-full transition-all duration-200 focus:outline-none focus:border-gf-accent"
          />
        </div>

        <hr className="border-gf-border2 my-5"/>

        {/* Visibility cards */}
        <div className="flex flex-col gap-1.5 mb-4 select-none">
          <label className="text-xs font-bold text-gf-text">Visibility</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-1.5">
            
            <div 
              onClick={() => setIsPublic(true)}
              className={`border-2 rounded-gf p-3 cursor-pointer transition-all duration-150 ${
                isPublic 
                  ? 'border-gf-green-lt bg-gf-green-glow' 
                  : 'border-gf-border bg-white hover:bg-gf-bg'
              }`}
            >
              <h4 className="text-xs font-extrabold text-gf-text flex items-center gap-1.5">🌐 Public</h4>
              <p className="text-[11px] text-gf-text2 mt-1 leading-normal font-medium">
                Anyone on GitFlow can see this repository. You choose who can commit.
              </p>
            </div>

            <div 
              onClick={() => setIsPublic(false)}
              className={`border-2 rounded-gf p-3 cursor-pointer transition-all duration-150 ${
                !isPublic 
                  ? 'border-gf-green-lt bg-gf-green-glow' 
                  : 'border-gf-border bg-white hover:bg-gf-bg'
              }`}
            >
              <h4 className="text-xs font-extrabold text-gf-text flex items-center gap-1.5">🔒 Private</h4>
              <p className="text-[11px] text-gf-text2 mt-1 leading-normal font-medium">
                You choose who can see and commit to this repository.
              </p>
            </div>

          </div>
        </div>

        <hr className="border-gf-border2 my-5"/>

        {/* Initializations */}
        <div className="flex flex-col gap-1.5 select-none">
          <label className="text-xs font-bold text-gf-text">Initialize repository</label>
          
          <div className="flex items-center justify-between py-2.5 border-b border-gf-border2">
            <div>
              <label className="text-xs font-semibold text-gf-text cursor-pointer" htmlFor="cbReadme">Add a README file</label>
              <p className="text-[11px] text-gf-text3 mt-0.5">Describe your project so others understand what it does.</p>
            </div>
            <input 
              id="cbReadme"
              type="checkbox" 
              checked={addReadme}
              onChange={(e) => setAddReadme(e.target.checked)}
              className="w-4 h-4 accent-gf-green-lt cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between py-2.5 border-b border-gf-border2">
            <div>
              <label className="text-xs font-semibold text-gf-text cursor-pointer" htmlFor="cbGitignore">Add .gitignore</label>
              <p className="text-[11px] text-gf-text3 mt-0.5">Choose files not to track from a list of templates.</p>
            </div>
            <input 
              id="cbGitignore"
              type="checkbox" 
              checked={addGitignore}
              onChange={(e) => setAddGitignore(e.target.checked)}
              className="w-4 h-4 accent-gf-green-lt cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between py-2.5">
            <div>
              <label className="text-xs font-semibold text-gf-text">Choose a license</label>
              <p className="text-[11px] text-gf-text3 mt-0.5">Determine how others can use your code.</p>
            </div>
            <select 
              value={license}
              onChange={(e) => setLicense(e.target.value)}
              className="text-xs border border-gf-border rounded-gf py-1 px-2.5 bg-white cursor-pointer focus:outline-none"
            >
              <option>None</option>
              <option>MIT License</option>
              <option>Apache 2.0</option>
              <option>GPL v3</option>
            </select>
          </div>

        </div>

        <div className="flex gap-2.5 mt-5 select-none">
          <button 
            type="submit"
            className="px-4 py-2 bg-gf-green-lt text-white font-bold hover:bg-gf-green text-xs rounded-gf transition-all cursor-pointer shadow-sm shadow-gf-green-lt/20"
          >
            Create repository
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/')} 
            className="px-4 py-2 border border-gf-border text-gf-text font-bold hover:bg-gf-bg text-xs rounded-gf transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </div>

      </form>

      {/* Danger Zone */}
      <div className="border border-gf-danger rounded-gf-lg p-4 bg-red-50/50 mt-5 select-none">
        <h4 className="text-gf-danger text-xs font-bold flex items-center gap-1.5">⚠️ Danger Zone</h4>
        
        <div className="flex items-center justify-between border-b border-gf-border2 py-3 mt-1.5">
          <div>
            <div className="font-semibold text-xs text-gf-text">Rename this repository</div>
            <p className="text-[10px] text-gf-text3 mt-0.5">Renaming may break existing links and integrations.</p>
          </div>
          <button 
            onClick={handleRename}
            className="px-3 py-1 border border-gf-border hover:bg-gf-bg rounded-gf font-bold text-gf-text text-xs transition-colors cursor-pointer"
          >
            Rename
          </button>
        </div>

        <div className="flex items-center justify-between py-3">
          <div>
            <div className="font-semibold text-xs text-gf-danger">Delete this repository</div>
            <p className="text-[10px] text-gf-text3 mt-0.5">This is permanent. All data will be lost.</p>
          </div>
          <button 
            onClick={handleDelete}
            className="px-3 py-1 bg-gf-danger hover:bg-red-700 text-white font-bold rounded-gf text-xs transition-colors cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>

    </div>
  )
}
