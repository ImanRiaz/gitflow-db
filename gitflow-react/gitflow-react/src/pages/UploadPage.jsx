import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function UploadPage() {
  const navigate = useNavigate()

  const [files, setFiles] = useState([])
  const [isDragging, setIsDragging] = useState(false)
  const [commitMsg, setCommitMsg] = useState('')
  const [commitDesc, setCommitDesc] = useState('')
  const [branchOption, setBranchOption] = useState('main')
  const [newBranchName, setNewBranchName] = useState('patch/upload-files')

  const handleFiles = (incomingFiles) => {
    const list = [...files]
    for (let i = 0; i < incomingFiles.length; i++) {
      list.push(incomingFiles[i])
    }
    setFiles(list)
  }

  const removeFile = (index) => {
    const list = [...files]
    list.splice(index, 1)
    setFiles(list)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (files.length === 0) {
      alert('Please add at least one file.')
      return
    }
    const msg = commitMsg || 'Add files via upload'
    alert(`✅ ${files.length} file(s) committed: "${msg}" to branch "${branchOption === 'main' ? 'main' : newBranchName}"`)
    setFiles([])
    navigate('/repo')
  }

  return (
    <div className="max-w-[700px] mx-auto px-6 pb-10 font-outfit">
      <h2 className="text-lg font-bold text-gf-text mt-5">Upload Files</h2>
      <p className="text-xs text-gf-text3 mt-1 mb-4">
        Upload files to <strong>ahmad_dev / dbms-github-clone</strong> on branch <strong>main</strong>
      </p>

      <form onSubmit={handleSubmit} className="bg-white border border-gf-border rounded-gf-lg shadow-gf-sm overflow-hidden p-5 transition-all duration-200 hover:shadow-gf-md">
        
        {/* Drop Zone */}
        <div 
          onClick={() => document.getElementById('fileInputEl').click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`drop-zone select-none ${isDragging ? 'dragging' : ''}`}
        >
          <input 
            type="file" 
            id="fileInputEl" 
            multiple 
            onChange={(e) => handleFiles(e.target.files)} 
            className="hidden" 
          />
          <div className="text-4xl mb-2.5">📂</div>
          <h4 className="text-sm font-bold text-gf-text">Drag &amp; drop files here</h4>
          <p className="text-xs text-gf-text3 mt-1">or click to browse — supports any file type</p>
        </div>

        {/* Selected File list */}
        {files.length > 0 && (
          <div className="mt-3.5 space-y-1.5 max-h-48 overflow-y-auto">
            {files.map((f, i) => {
              const ext = f.name.split('.').pop().toUpperCase()
              return (
                <div key={i} className="flex items-center gap-2.5 p-2.5 bg-white border border-gf-border rounded-gf text-xs">
                  <span className="font-mono text-[10px] bg-gf-bg3 px-1.5 py-0.5 rounded text-gf-text2 font-bold shrink-0">{ext}</span>
                  <span className="flex-1 font-semibold text-gf-text truncate select-all">{f.name}</span>
                  <span className="text-[11px] text-gf-text3 font-medium shrink-0">{(f.size / 1024).toFixed(1)} KB</span>
                  <button 
                    type="button"
                    onClick={() => removeFile(i)} 
                    className="text-gf-danger hover:text-red-700 bg-none border-none text-lg leading-none px-1 cursor-pointer shrink-0"
                  >
                    ×
                  </button>
                </div>
              )
            })}
          </div>
        )}

        <hr className="border-gf-border2 my-5"/>

        {/* Commit Details Form */}
        <div className="flex flex-col gap-1.5 mb-4">
          <label className="text-xs font-bold text-gf-text">Commit message</label>
          <input 
            type="text" 
            value={commitMsg}
            onChange={(e) => setCommitMsg(e.target.value)}
            placeholder="Add files via upload" 
            className="border border-gf-border rounded-gf py-2 px-3 font-outfit text-xs text-gf-text bg-white w-full transition-all duration-200 focus:outline-none focus:border-gf-accent"
          />
        </div>

        <div className="flex flex-col gap-1.5 mb-4">
          <label className="text-xs font-bold text-gf-text">
            Extended description <span className="text-gf-text3 font-medium">(optional)</span>
          </label>
          <textarea 
            rows="2" 
            value={commitDesc}
            onChange={(e) => setCommitDesc(e.target.value)}
            placeholder="Describe what you changed…" 
            className="border border-gf-border rounded-gf py-2 px-3 font-outfit text-xs text-gf-text bg-white w-full resize-none transition-all duration-200 focus:outline-none focus:border-gf-accent"
          />
        </div>

        <hr className="border-gf-border2 my-5"/>

        {/* Branch Option Select */}
        <div className="flex flex-col gap-1.5 select-none">
          <label className="text-xs font-bold text-gf-text mb-1">Choose branch</label>
          
          <label className="flex items-center gap-2 text-xs text-gf-text2 cursor-pointer">
            <input 
              type="radio" 
              name="branchSelect" 
              checked={branchOption === 'main'} 
              onChange={() => setBranchOption('main')}
              className="w-3.5 h-3.5 accent-gf-accent cursor-pointer" 
            />
            <span>Commit directly to <strong className="text-gf-text ml-0.5">main</strong></span>
          </label>

          <label className="flex items-center gap-2 text-xs text-gf-text2 cursor-pointer mt-1.5">
            <input 
              type="radio" 
              name="branchSelect" 
              checked={branchOption === 'new'} 
              onChange={() => setBranchOption('new')}
              className="w-3.5 h-3.5 accent-gf-accent cursor-pointer" 
            />
            <span>Create a <strong className="text-gf-text ml-0.5">new branch</strong> and open a pull request</span>
          </label>

          {branchOption === 'new' && (
            <input 
              type="text" 
              value={newBranchName}
              onChange={(e) => setNewBranchName(e.target.value.replace(/\s+/g, '-'))}
              placeholder="patch/upload-files" 
              className="mt-2 ml-5 border border-gf-border rounded-gf py-1.5 px-3 font-mono text-[11px] text-gf-text bg-white w-60 transition-all focus:outline-none focus:border-gf-accent"
            />
          )}
        </div>

        <div className="flex gap-2.5 mt-6 select-none">
          <button 
            type="submit"
            className="px-4 py-2 bg-gf-green-lt text-white font-bold hover:bg-gf-green text-xs rounded-gf transition-all cursor-pointer shadow-sm shadow-gf-green-lt/20"
          >
            ✅ Commit changes
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/repo')} 
            className="px-4 py-2 border border-gf-border text-gf-text font-bold hover:bg-gf-bg text-xs rounded-gf transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  )
}
