import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function SignInPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSignIn = (e) => {
    e.preventDefault()
    // Simple mock sign in flow
    alert('Logged in successfully!')
    navigate('/')
  }

  return (
    <div className="auth-wrap select-none font-outfit">
      <div className="bg-white border border-gf-border rounded-2xl p-9 w-full max-w-[400px] shadow-gf-lg transition-all duration-300 hover:shadow-2xl">
        <div className="text-center mb-6">
          <div className="w-13 h-13 rounded-full bg-gradient-to-br from-gf-green-lt to-gf-accent flex items-center justify-center text-white text-2xl font-bold mx-auto mb-2 shadow-md shadow-gf-green-lt/20 animate-bounce">
            ⬡
          </div>
          <h1 className="font-playfair text-3xl font-extrabold text-gf-green">GitFlow</h1>
          <p className="text-gf-text3 text-xs mt-1">Sign in to your account</p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 my-4">
          <button 
            type="button" 
            onClick={() => { alert('GitHub Auth Selected'); navigate('/') }} 
            className="flex items-center justify-center gap-2 p-2 border border-gf-border rounded-gf bg-white hover:bg-gf-bg border-gf-border hover:border-gf-text3 transition-all duration-150 text-xs font-semibold text-gf-text"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#333">
              <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12"/>
            </svg>
            GitHub
          </button>
          <button 
            type="button" 
            onClick={() => { alert('Google Auth Selected'); navigate('/') }} 
            className="flex items-center justify-center gap-2 p-2 border border-gf-border rounded-gf bg-white hover:bg-gf-bg border-gf-border hover:border-gf-text3 transition-all duration-150 text-xs font-semibold text-gf-text"
          >
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </button>
        </div>

        <div className="flex items-center gap-3 my-4 text-gf-text3 text-xs select-none">
          <div className="flex-1 h-[1px] bg-gf-border2"></div>
          <span>or continue with email</span>
          <div className="flex-1 h-[1px] bg-gf-border2"></div>
        </div>

        <form onSubmit={handleSignIn} className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gf-text">Email address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com" 
              className="border border-gf-border rounded-gf py-2 px-3 font-outfit text-xs text-gf-text bg-white w-full transition-all duration-200 focus:outline-none focus:border-gf-accent focus:ring-3 focus:ring-gf-accent/10"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gf-text">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="border border-gf-border rounded-gf py-2 px-3 font-outfit text-xs text-gf-text bg-white w-full transition-all duration-200 focus:outline-none focus:border-gf-accent focus:ring-3 focus:ring-gf-accent/10"
            />
            <div className="text-[11px] mt-0.5">
              <a href="#" onClick={(e) => { e.preventDefault(); alert('Password reset sent to your email.'); }} className="text-gf-accent hover:underline">Forgot password?</a>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-gf-text2 cursor-pointer select-none">
            <input type="checkbox" defaultChecked className="w-3.5 h-3.5 accent-gf-green-lt cursor-pointer rounded border-gf-border" />
            <span>Remember me for 30 days</span>
          </label>

          <button 
            type="submit" 
            className="w-full justify-center py-2.5 px-4 rounded-gf font-outfit text-xs font-bold bg-gf-green-lt text-white hover:bg-gf-green transition-all duration-150 shadow-md shadow-gf-green-lt/20 cursor-pointer flex items-center gap-1.5"
          >
            Sign in to GitFlow
          </button>
        </form>

        <p className="text-center mt-6 text-xs text-gf-text3">
          Don't have an account?{' '}
          <Link to="/signup" className="text-gf-accent hover:underline font-semibold">Sign up free</Link>
        </p>
      </div>
    </div>
  )
}
