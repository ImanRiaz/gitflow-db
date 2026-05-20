import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

export default function EditorPage() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const editorRef = useRef(null)

  // VS Code Open Tab States
  const [tabs, setTabs] = useState([
    { name: 'README.md', content: `# dbms-github-clone\n\nA GitHub-like web application built as a **DBMS course project**.\n\n## Features\n\n- User authentication (Sign In / Sign Up)\n- Repository management (Create, Read, Update, Delete)\n- File upload and commit tracking\n- User profiles with contribution heatmap\n- Public and private repositories\n\n## Tech Stack\n\n- **Frontend**: HTML, CSS, JavaScript\n- **Backend**: Node.js, Express.js\n- **Database**: MySQL (DBMS Project)\n\n## Getting Started\n\n\`\`\`bash\n# Clone the repository\ngit clone https://gitflow.io/ahmad_dev/dbms-github-clone\n\n# Install dependencies\nnpm install\n\n# Run the development server\nnpm run dev\n\`\`\`\n\n## Database Schema\n\n| Table        | Description              |\n|--------------|--------------------------|\n| users        | User accounts & profiles |\n| repositories | Repo metadata            |\n| commits      | Commit history           |\n| files        | File storage references  |\n\n## Author\n\n**Ahmad Khan** — @ahmad_dev\n\n---\n*Made with ❤️ for DBMS course*` }
  ])
  const [activeTabName, setActiveTabName] = useState('README.md')
  const [edMode, setEdMode] = useState('edit') // 'edit', 'preview', 'split'
  const [filename, setFilename] = useState('README.md')
  const [lang, setLang] = useState('markdown')
  const [unsavedMsg, setUnsavedMsg] = useState('')
  const [unsavedColor, setUnsavedColor] = useState('text-yellow-400')
  const [cursorPos, setCursorPos] = useState('Ln 1, Col 1')
  const [words, setWords] = useState(0)
  const [chars, setChars] = useState(0)

  // Commit form states
  const [commitMsg, setCommitMsg] = useState('')
  const [commitDesc, setCommitDesc] = useState('')
  const [commitBranch, setCommitBranch] = useState('main')
  const [newBranchName, setNewBranchName] = useState('')

  // Get current active tab content
  const activeTab = tabs.find(t => t.name === activeTabName) || { name: '', content: '' }

  // Sync state stats when tab content changes
  useEffect(() => {
    if (activeTab) {
      updateStats(activeTab.content)
      setFilename(activeTab.name)
      detectLanguage(activeTab.name)
    }
  }, [activeTabName, tabs])

  const detectLanguage = (name) => {
    const ext = name.split('.').pop().toLowerCase()
    const map = { md: 'markdown', markdown: 'markdown', js: 'javascript', jsx: 'javascript', py: 'python', sql: 'sql', html: 'html', css: 'css', json: 'json' }
    setLang(map[ext] || 'text')
  }

  const updateStats = (v) => {
    const w = v.trim() ? v.trim().split(/\s+/).length : 0
    setWords(w)
    setChars(v.length)
  }

  const handleEditorChange = (e) => {
    const updatedContent = e.target.value
    setTabs(prev => prev.map(t => t.name === activeTabName ? { ...t, content: updatedContent } : t))
    updateStats(updatedContent)
    setUnsavedMsg('● Unsaved changes')
    setUnsavedColor('text-amber-500')
  }

  const handleTabClick = (name) => {
    // Save state filename
    setActiveTabName(name)
  }

  const closeTab = (e, name) => {
    e.stopPropagation()
    if (tabs.length === 1) {
      alert("At least one tab must remain open.")
      return
    }
    const idx = tabs.findIndex(t => t.name === name)
    const newTabs = tabs.filter(t => t.name !== name)
    setTabs(newTabs)
    
    if (activeTabName === name) {
      const fallbackTab = newTabs[idx - 1] || newTabs[0]
      setActiveTabName(fallbackTab.name)
    }
  }

  const createNewTab = () => {
    const name = prompt('New file name:', 'untitled.js')
    if (!name) return
    if (tabs.some(t => t.name === name)) {
      alert("A file with this name is already open.")
      return
    }
    const newTab = { name, content: '' }
    setTabs(prev => [...prev, newTab])
    setActiveTabName(name)
  }

  const handleFilenameInput = (e) => {
    const newName = e.target.value
    setFilename(newName)
    setTabs(prev => prev.map(t => t.name === activeTabName ? { ...t, name: newName } : t))
    setActiveTabName(newName)
    detectLanguage(newName)
  }

  const handleLangChange = (e) => {
    setLang(e.target.value)
  }

  const updateCursorPos = () => {
    const el = editorRef.current
    if (!el) return
    const val = el.value.substring(0, el.selectionStart)
    const lines = val.split('\n')
    setCursorPos(`Ln ${lines.length}, Col ${lines[lines.length - 1].length + 1}`)
  }

  // Keyboard tabs trigger double space
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      const el = editorRef.current
      const start = el.selectionStart
      const end = el.selectionEnd
      const val = el.value
      const updated = val.substring(0, start) + '  ' + val.substring(end)
      
      setTabs(prev => prev.map(t => t.name === activeTabName ? { ...t, content: updated } : t))
      updateStats(updated)

      setTimeout(() => {
        el.selectionStart = el.selectionEnd = start + 2
      }, 0)
    }
  }

  // Formatting operations
  const wrapText = (before, after) => {
    const el = editorRef.current
    if (!el) return
    const start = el.selectionStart
    const end = el.selectionEnd
    const selected = el.value.substring(start, end) || 'text'
    const updated = el.value.substring(0, start) + before + selected + after + el.value.substring(end)
    
    setTabs(prev => prev.map(t => t.name === activeTabName ? { ...t, content: updated } : t))
    updateStats(updated)

    setTimeout(() => {
      el.focus()
      el.selectionStart = start + before.length
      el.selectionEnd = start + before.length + selected.length
    }, 0)
  }

  const insertLine = (prefix) => {
    const el = editorRef.current
    if (!el) return
    const start = el.selectionStart
    const before = el.value.substring(0, start)
    const after = el.value.substring(start)
    const nl = before.length && !before.endsWith('\n') ? '\n' : ''
    const updated = before + nl + prefix + after
    
    setTabs(prev => prev.map(t => t.name === activeTabName ? { ...t, content: updated } : t))
    updateStats(updated)

    setTimeout(() => {
      el.focus()
      el.selectionStart = el.selectionEnd = start + nl.length + prefix.length
    }, 0)
  }

  const insertCodeBlock = () => {
    wrapText('\n```' + lang + '\n', '  \n```\n')
  }

  const insertLink = () => {
    const url = prompt('Enter URL:', 'https://')
    if (!url) return
    const txt = prompt('Link text:', 'Click here') || 'link'
    wrapText(`[${txt}](`, `)`)
    
    // Quick replace to insert url parameter correctly
    setTimeout(() => {
      const el = editorRef.current
      const curVal = el.value
      const replaced = curVal.replace(`[${txt}]()`, `[${txt}](${url})`)
      setTabs(prev => prev.map(t => t.name === activeTabName ? { ...t, content: replaced } : t))
      updateStats(replaced)
    }, 10)
  }

  const insertTable = () => {
    const tbl = '\n| Column 1 | Column 2 | Column 3 |\n|----------|----------|----------|\n| Cell 1   | Cell 2   | Cell 3   |\n'
    const el = editorRef.current
    const start = el.selectionStart
    const updated = el.value.substring(0, start) + tbl + el.value.substring(start)
    
    setTabs(prev => prev.map(t => t.name === activeTabName ? { ...t, content: updated } : t))
    updateStats(updated)
    setTimeout(() => el.focus(), 0)
  }

  const downloadFile = () => {
    const blob = new Blob([activeTab.content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
  }

  const copyCode = () => {
    navigator.clipboard.writeText(activeTab.content)
      .then(() => alert('Copied code to clipboard!'))
  }

  const clearEditor = () => {
    if (confirm('Are you sure you want to clear all content?')) {
      setTabs(prev => prev.map(t => t.name === activeTabName ? { ...t, content: '' } : t))
      updateStats('')
    }
  }

  // Open Local File
  const handleLocalFileOpen = (e) => {
    const file = e.target.files[0]
    if (!file) return
    
    const isText = file.type.startsWith('text') || file.type.includes('json') || file.type.includes('javascript') || file.type === ''
    if (!isText) {
      setUnsavedMsg('⚠️ Binary file — cannot open')
      setUnsavedColor('text-red-400')
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const content = event.target.result
      // Add tab
      setTabs(prev => {
        if (prev.some(t => t.name === file.name)) {
          return prev.map(t => t.name === file.name ? { ...t, content } : t)
        }
        return [...prev, { name: file.name, content }]
      })
      setActiveTabName(file.name)
      
      setUnsavedMsg(`✅ Opened ${file.name}`)
      setUnsavedColor('text-green-400')
      setTimeout(() => setUnsavedMsg(''), 3000)
    }
    reader.readAsText(file)
  }

  const handleCommitSubmit = () => {
    const msg = commitMsg || `Update ${activeTabName}`
    setUnsavedMsg(`✓ Committed: ${msg}`)
    setUnsavedColor('text-gf-green')
    alert(`✅ Committed changes successfully: "${msg}"`)
    navigate('/repo')
  }

  // Live Markdown Regex Parser
  const parseMarkdown = (md) => {
    if (!md) return ''
    let html = md
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>')
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>')
    html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>')
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>')
    html = html.replace(/~~(.+?)~~/g, '<s>$1</s>')
    html = html.replace(/```[\w]*\n([\s\S]*?)```/g, '<pre>$1</pre>')
    html = html.replace(/`(.+?)`/g, '<code>$1</code>')
    html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    html = html.replace(/^- (.+)$/gm, '<li>$1</li>')
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    html = html.replace(/^---$/gm, '<hr/>')
    html = html.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" style="color:#0969da" target="_blank">$1</a>')
    
    // Simple table replacement
    html = html.replace(/\|(.+)\|/g, (match) => {
      const cells = match.split('|').filter(c => c.trim() && !/^[-\s]+$/.test(c))
      if (cells.length === 0) return ''
      return '<tr>' + cells.map(c => `<td style="padding:6px 12px;border:1px solid #444">${c.trim()}</td>`).join('') + '</tr>'
    })
    html = html.replace(/<tr>/g, '<table style="border-collapse:collapse;margin:10px 0;width:100%"><tr>').replace(/<\/tr>/g, '</tr></table>')

    return html
  }

  const renderLines = () => {
    const linesCount = activeTab.content.split('\n').length
    return Array.from({ length: linesCount }, (_, i) => i + 1).map(n => (
      <div key={n}>{n}</div>
    ))
  }

  return (
    <div className="max-w-[960px] mx-auto px-6 pb-10 mt-5 font-outfit select-none">
      <div className="editor-wrap">
        
        {/* VS Code titlebar tabs */}
        <div className="vsc-titlebar">
          {tabs.map((t) => (
            <div 
              key={t.name}
              onClick={() => handleTabClick(t.name)}
              className={`vsc-tab ${activeTabName === t.name ? 'active' : ''}`}
            >
              <span>{t.name.endsWith('.md') ? '📝' : '📄'}</span>
              <span className="truncate max-w-[100px]">{t.name}</span>
              <span 
                onClick={(e) => closeTab(e, t.name)}
                className="vtclose hover:bg-neutral-700 rounded-sm"
              >
                ×
              </span>
            </div>
          ))}
          <div 
            onClick={createNewTab}
            className="vsc-tab-new"
            title="New File"
          >
            +
          </div>
        </div>

        {/* Breadcrumbs */}
        <div className="vsc-breadcrumb font-mono select-all">
          <span>dbms-github-clone</span>
          <span className="vsc-bc-sep">›</span>
          <span className="vsc-bc-active text-neutral-300">{activeTabName}</span>
        </div>

        {/* Filename Input bar controls */}
        <div className="flex flex-wrap gap-3 items-center p-3 bg-vsc-sidebar border-b border-vsc-border text-xs">
          <span className="text-neutral-500 font-bold font-mono">📁</span>
          <input 
            type="text"
            value={filename}
            onChange={handleFilenameInput}
            className="bg-[#3c3c3c] border border-neutral-600 rounded px-2.5 py-1 text-neutral-200 font-mono text-xs w-48 focus:outline-none focus:border-gf-accent"
          />
          <button 
            type="button"
            onClick={() => fileInputRef.current.click()}
            className="flex items-center gap-1.5 px-3 py-1 border border-neutral-600 rounded bg-[#3c3c3c] hover:bg-vsc-blue text-neutral-300 hover:text-white transition-all text-xs font-bold font-mono cursor-pointer"
          >
            📂 Open File
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleLocalFileOpen} 
            className="hidden" 
          />

          <select 
            value={lang} 
            onChange={handleLangChange}
            className="bg-[#3c3c3c] border border-neutral-600 rounded px-2.5 py-1 text-neutral-400 font-mono text-xs cursor-pointer focus:outline-none"
          >
            <option value="markdown">Markdown</option>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="sql">SQL</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
            <option value="json">JSON</option>
            <option value="text">Plain Text</option>
          </select>

          {unsavedMsg && (
            <span className={`ml-auto font-mono text-xs ${unsavedColor}`}>
              {unsavedMsg}
            </span>
          )}
        </div>

        {/* Action Formatting Toolbar */}
        <div className="editor-toolbar">
          <button onClick={() => wrapText('**', '**')} className="ed-btn" title="Bold"><b className="text-sky-400">B</b></button>
          <button onClick={() => wrapText('*', '*')} className="ed-btn" title="Italic"><i className="text-cyan-400">I</i></button>
          <button onClick={() => wrapText('~~', '~~')} className="ed-btn" title="Strikethrough"><s>S</s></button>
          <button onClick={() => insertLine('# ')} className="ed-btn text-teal-400" title="H1">H1</button>
          <button onClick={() => insertLine('## ')} className="ed-btn text-teal-400" title="H2">H2</button>
          <button onClick={() => insertLine('### ')} className="ed-btn text-teal-400" title="H3">H3</button>
          <div className="ed-sep"></div>
          <button onClick={() => insertLine('- ')} className="ed-btn" title="Bullet">• List</button>
          <button onClick={() => insertLine('1. ')} className="ed-btn" title="Numbered">1. List</button>
          <button onClick={() => insertLine('> ')} className="ed-btn text-amber-500" title="Quote">" Quote</button>
          <div className="ed-sep"></div>
          <button onClick={() => wrapText('`', '`')} className="ed-btn text-emerald-400" title="Inline code">&lt;/&gt;</button>
          <button onClick={insertCodeBlock} className="ed-btn text-emerald-400" title="Code block">``` Block</button>
          <button onClick={() => insertLine('---')} className="ed-btn" title="HR">─ HR</button>
          <div className="ed-sep"></div>
          <button onClick={insertLink} className="ed-btn text-sky-400" title="Link">🔗 Link</button>
          <button onClick={insertTable} className="ed-btn" title="Table">⊞ Table</button>
          <div className="ed-sep"></div>
          <button onClick={downloadFile} className="ed-btn text-teal-400" title="Download Save">⬇ Save</button>
          <button onClick={copyCode} className="ed-btn text-cyan-400" title="Copy all">📋 Copy</button>
          <button onClick={clearEditor} className="ed-btn text-red-500" title="Clear">🗑</button>
        </div>

        {/* View Mode selection */}
        <div className="editor-tabs">
          <button 
            onClick={() => setEdMode('edit')} 
            className={`ed-tab ${edMode === 'edit' ? 'active' : ''}`}
          >
            Edit
          </button>
          <button 
            onClick={() => setEdMode('preview')} 
            className={`ed-tab ${edMode === 'preview' ? 'active' : ''}`}
          >
            Preview
          </button>
          <button 
            onClick={() => setEdMode('split')} 
            className={`ed-tab ${edMode === 'split' ? 'active' : ''}`}
          >
            Split
          </button>
        </div>

        {/* Real Editor body */}
        <div className="editor-body">
          {(edMode === 'edit' || edMode === 'split') && (
            <>
              <div className="line-nums text-neutral-600 select-none">
                {renderLines()}
              </div>
              <textarea 
                ref={editorRef}
                value={activeTab.content}
                onChange={handleEditorChange}
                onKeyDown={handleKeyDown}
                onSelect={updateCursorPos}
                onClick={updateCursorPos}
                onKeyUp={updateCursorPos}
                spellCheck="false" 
                autoCorrect="off" 
                autoCapitalize="off"
                className="code-editor"
                placeholder="# Write markdown/code here..."
              />
            </>
          )}

          {(edMode === 'preview' || edMode === 'split') && (
            <div 
              className="md-preview prose prose-invert select-text"
              dangerouslySetInnerHTML={{ __html: parseMarkdown(activeTab.content) }}
            />
          )}
        </div>

        {/* VSC Status bar */}
        <div className="editor-status select-none">
          <span className="flex items-center gap-1">⎇ &nbsp;main</span>
          <span>{cursorPos}</span>
          <span className="ml-auto flex gap-4">
            <span>Words: {words} | Chars: {chars}</span>
            <span className="capitalize">{lang}</span>
            <span>UTF-8</span>
            <span>Spaces: 2</span>
          </span>
        </div>

        {/* Commit panel */}
        <div className="commit-panel p-4 select-none">
          <h4 className="text-neutral-400 font-bold text-xs uppercase tracking-wider mb-2.5">💾 Commit Changes</h4>
          <input 
            type="text" 
            value={commitMsg}
            onChange={(e) => setCommitMsg(e.target.value)}
            placeholder={`Commit message (e.g., Updated ${activeTabName} with setup instructions)`} 
            className="commit-msg-input"
          />
          <textarea 
            rows="2"
            value={commitDesc}
            onChange={(e) => setCommitDesc(e.target.value)}
            placeholder="Extended description (optional)…" 
            className="w-full border border-neutral-600 rounded p-2.5 font-mono text-xs text-neutral-300 bg-[#3c3c3c] resize-none focus:outline-none focus:border-gf-accent"
          />
          
          <div className="flex flex-wrap items-center gap-4 mt-3">
            <label className="flex items-center gap-1.5 text-xs text-neutral-400 cursor-pointer">
              <input 
                type="radio" 
                name="commitBranch" 
                checked={commitBranch === 'main'}
                onChange={() => setCommitBranch('main')}
                className="accent-vsc-blue" 
              />
              <span>Commit directly to <strong className="text-teal-400">main</strong></span>
            </label>

            <label className="flex items-center gap-1.5 text-xs text-neutral-400 cursor-pointer">
              <input 
                type="radio" 
                name="commitBranch" 
                checked={commitBranch === 'new'}
                onChange={() => setCommitBranch('new')}
                className="accent-vsc-blue" 
              />
              <span>New branch</span>
            </label>

            {commitBranch === 'new' && (
              <input 
                type="text" 
                value={newBranchName}
                onChange={(e) => setNewBranchName(e.target.value.replace(/\s+/g, '-'))}
                placeholder="new-branch-name"
                className="bg-[#3c3c3c] border border-neutral-600 rounded px-2.5 py-1 text-xs text-neutral-200 font-mono focus:outline-none"
              />
            )}

            <button 
              onClick={handleCommitSubmit}
              className="ml-auto px-4 py-2 bg-gf-green-lt text-white hover:bg-gf-green font-bold text-xs rounded-gf transition-all cursor-pointer shadow-sm shadow-gf-green-lt/20"
            >
              ✅ Commit
            </button>
            <button 
              onClick={() => navigate('/repo')}
              className="px-4 py-2 bg-neutral-700 border border-neutral-600 hover:bg-neutral-600 text-neutral-300 font-bold text-xs rounded-gf transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
