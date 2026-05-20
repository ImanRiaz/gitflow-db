import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function FeedPage() {
  const navigate = useNavigate()

  const repos = [
    { name: 'ecommerce-site', lang: 'JavaScript', color: '#f7df1e', isPublic: true, isPrivate: false },
    { name: 'dbms-project', lang: 'TypeScript', color: '#3178c6', isPublic: false, isPrivate: true },
    { name: 'portfolio-v2', lang: 'Python', color: '#2ea043', isPublic: true, isPrivate: false },
    { name: 'html-exercises', lang: 'HTML', color: '#e34c26', isPublic: false, isPrivate: false }
  ]

  const topics = ['python', 'react', 'machine-learning', 'open-source', 'webdev', 'dbms']

  const feeds = [
    {
      id: 1,
      type: 'push',
      user: 'sara_codes',
      action: 'pushed 3 commits to',
      repo: 'neural-notes',
      details: [
        'Updated model weights and training script',
        'Fixed data loader memory leak',
        'Added evaluation metrics'
      ],
      time: '2 hours ago',
      lang: 'Python',
      branch: 'main branch',
      colorClass: 'bg-gf-green-pale text-gf-green',
      emoji: '🔀'
    },
    {
      id: 2,
      type: 'star',
      user: 'dev_bilal',
      action: 'starred',
      repo: 'react-dashboard-ui',
      details: 'A responsive admin dashboard built with React, TailwindCSS, and Recharts — 847 stars total.',
      time: '5 hours ago',
      lang: 'JavaScript',
      colorClass: 'bg-blue-100 text-blue-700',
      emoji: '⭐'
    },
    {
      id: 3,
      type: 'create',
      user: 'usman_t',
      action: 'created a new repository',
      repo: 'ml-roadmap',
      details: 'A structured 6-month roadmap to learn machine learning from scratch with resources and projects.',
      time: 'Yesterday',
      lang: 'Markdown',
      isPublic: true,
      colorClass: 'bg-purple-100 text-purple-700',
      emoji: '🎉'
    },
    {
      id: 4,
      type: 'fork',
      user: 'fareeha_q',
      action: 'forked',
      repo: 'open-chat-app',
      details: 'Added real-time typing indicators and emoji reactions to the original chat application.',
      time: '2 days ago',
      lang: 'TypeScript',
      colorClass: 'bg-amber-100 text-amber-700',
      emoji: '🍴'
    }
  ]

  return (
    <div className="max-w-[960px] mx-auto px-6 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-5 mt-5">
        
        {/* Sidebar */}
        <div className="flex flex-col gap-4">
          
          {/* Mini Profile */}
          <div className="flex flex-col items-center text-center p-5 bg-white border border-gf-border rounded-gf-lg shadow-gf-sm select-none transition-all hover:shadow-gf-md">
            <div className="w-18 h-18 rounded-full bg-gradient-to-br from-gf-green-lt to-gf-accent flex items-center justify-center text-white font-extrabold text-2xl border-3 border-gf-border mb-3 shadow-inner">
              A
            </div>
            <h3 className="text-sm font-bold text-gf-text">Ahmad Khan</h3>
            <p className="font-mono text-[10px] text-gf-text3">@ahmad_dev</p>
            
            <div className="grid grid-cols-3 gap-[1px] bg-gf-border2 border border-gf-border2 rounded-gf overflow-hidden mt-3.5 w-full text-center">
              <div className="bg-white p-2.5">
                <strong className="block text-sm font-bold text-gf-text">14</strong>
                <span className="text-[9px] text-gf-text3 font-medium uppercase tracking-wider">Repos</span>
              </div>
              <div className="bg-white p-2.5">
                <strong className="block text-sm font-bold text-gf-text">218</strong>
                <span className="text-[9px] text-gf-text3 font-medium uppercase tracking-wider">Follows</span>
              </div>
              <div className="bg-white p-2.5">
                <strong className="block text-sm font-bold text-gf-text">94</strong>
                <span className="text-[9px] text-gf-text3 font-medium uppercase tracking-wider">Stars</span>
              </div>
            </div>
            
            <button 
              onClick={() => navigate('/profile')}
              className="w-full mt-3 justify-center py-1.5 border border-gf-border rounded-gf font-outfit text-xs font-semibold text-gf-text bg-white hover:bg-gf-bg border-gf-border transition-all duration-150 cursor-pointer flex items-center gap-1.5"
            >
              Edit Profile
            </button>
          </div>

          {/* Recent Repos */}
          <div>
            <div className="text-[10px] font-bold text-gf-text2 uppercase tracking-wider px-1 mb-1.5">
              Recent Repositories
            </div>
            <div className="bg-white border border-gf-border rounded-gf-lg overflow-hidden shadow-gf-sm">
              {repos.map((repo, i) => (
                <Link 
                  key={i} 
                  to="/repo" 
                  className="p-3 border-b border-gf-border2 last:border-none flex items-center gap-2 text-gf-text hover:bg-gf-bg transition-colors duration-100 text-xs font-medium decoration-none"
                >
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: repo.color }}></div>
                  <span className="truncate">{repo.name}</span>
                  {repo.isPublic && <span className="ml-auto text-[9px] font-bold bg-gf-green-pale text-gf-green px-1.5 py-0.5 rounded-full uppercase">Public</span>}
                  {repo.isPrivate && <span className="ml-auto text-[9px] font-bold bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full uppercase">Private</span>}
                </Link>
              ))}
            </div>
          </div>

          {/* Explore Topics */}
          <div>
            <div className="text-[10px] font-bold text-gf-text2 uppercase tracking-wider px-1 mb-1.5">
              Explore Topics
            </div>
            <div className="flex flex-wrap gap-1.5">
              {topics.map((t, i) => (
                <span key={i} className="px-2.5 py-1 border border-gf-border rounded-full text-xs font-medium text-gf-text2 bg-gf-bg3 hover:bg-gf-border hover:text-gf-text cursor-pointer transition-colors duration-150 select-none">
                  {t}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Main Feed Content */}
        <div>
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-sm font-bold text-gf-text uppercase tracking-wide">Home Feed</h2>
            <button 
              onClick={() => navigate('/create')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-gf font-outfit text-xs font-bold bg-gf-green-lt text-white hover:bg-gf-green transition-all duration-150 shadow-sm shadow-gf-green-lt/20 cursor-pointer"
            >
              + New Repository
            </button>
          </div>

          <div className="space-y-3">
            {feeds.map((feed) => (
              <div 
                key={feed.id} 
                className="bg-white border border-gf-border rounded-gf-lg p-4 shadow-gf-sm flex gap-3.5 transition-all duration-150 hover:shadow-gf-md hover:-translate-y-[1px]"
              >
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-lg ${feed.colorClass}`}>
                  {feed.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-gf-text select-all">
                    <strong className="font-bold mr-1">{feed.user}</strong> 
                    {feed.action}{' '}
                    <Link to="/repo" className="text-gf-accent font-semibold hover:underline">{feed.repo}</Link>
                  </span>
                  
                  {Array.isArray(feed.details) ? (
                    <div className="text-xs text-gf-text2 mt-1.5 leading-relaxed bg-gf-bg/50 p-2 rounded border border-dashed border-gf-border">
                      {feed.details.map((line, k) => (
                        <div key={k}>• {line}</div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gf-text2 mt-1.5 leading-relaxed bg-gf-bg/50 p-2 rounded border border-dashed border-gf-border truncate-2-lines">
                      {feed.details}
                    </p>
                  )}

                  <div className="text-[10px] text-gf-text3 mt-2 flex items-center gap-2 font-medium">
                    <span>{feed.time}</span>
                    <span className="w-1 h-1 rounded-full bg-gf-text3"></span>
                    <span className="px-1.5 py-0.5 rounded-full bg-gf-bg3 text-gf-text2 font-bold uppercase text-[9px]">{feed.lang}</span>
                    {feed.branch && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-gf-text3"></span>
                        <span>{feed.branch}</span>
                      </>
                    )}
                    {feed.isPublic && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-gf-text3"></span>
                        <span className="text-gf-green font-bold uppercase text-[9px]">Public</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
