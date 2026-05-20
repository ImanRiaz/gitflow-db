import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function SignUpPage() {
  const navigate = useNavigate()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  
  // Password strength states
  const [strengthPercent, setStrengthPercent] = useState(0)
  const [strengthLabel, setStrengthLabel] = useState('Enter a password')
  const [strengthColor, setStrengthColor] = useState('#d1242f')

  const updateStrength = (val) => {
    setPassword(val)
    let score = 0
    if (!val) {
      setStrengthPercent(0)
      setStrengthLabel('Enter a password')
      setStrengthColor('#d1242f')
      return
    }
    if (val.length >= 8) score += 25
    if (/[A-Z]/.test(val)) score += 25
    if (/[0-9]/.test(val)) score += 25
    if (/[^a-zA-Z0-9]/.test(val)) score += 25

    setStrengthPercent(score)

    if (score <= 25) {
      setStrengthLabel('Weak')
      setStrengthColor('#d1242f')
    } else if (score <= 50) {
      setStrengthLabel('Fair')
      setStrengthColor('#9a6700')
    } else if (score <= 75) {
      setStrengthLabel('Good')
      setStrengthColor('#2ea043')
    } else {
      setStrengthLabel('Strong 💪')
      setStrengthColor('#1a7f37')
    }
  }

  const handleSignUp = (e) => {
    e.preventDefault()
    alert('Account created successfully!')
    navigate('/')
  }

  return (
    <div className="auth-wrap font-outfit select-none">
      <div className="bg-white border border-gf-border rounded-2xl p-9 w-full max-w-[440px] shadow-gf-lg transition-all duration-300 hover:shadow-2xl">
        <div className="text-center mb-6">
          <div className="w-13 h-13 rounded-full bg-gradient-to-br from-gf-green-lt to-gf-accent flex items-center justify-center text-white text-2xl font-bold mx-auto mb-2 shadow-md shadow-gf-green-lt/20 animate-bounce">
            ⬡
          </div>
          <h1 className="font-playfair text-3xl font-extrabold text-gf-green">GitFlow</h1>
          <p className="text-gf-text3 text-xs mt-1">Create your account — it's free!</p>
        </div>

        <form onSubmit={handleSignUp} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gf-text">First name</label>
              <input 
                type="text" 
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Ahmad" 
                className="border border-gf-border rounded-gf py-2 px-3 font-outfit text-xs text-gf-text bg-white w-full transition-all duration-200 focus:outline-none focus:border-gf-accent focus:ring-3 focus:ring-gf-accent/10"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gf-text">Last name</label>
              <input 
                type="text" 
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Khan" 
                className="border border-gf-border rounded-gf py-2 px-3 font-outfit text-xs text-gf-text bg-white w-full transition-all duration-200 focus:outline-none focus:border-gf-accent focus:ring-3 focus:ring-gf-accent/10"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gf-text">Username</label>
            <input 
              type="text" 
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="ahmad_dev" 
              className="border border-gf-border rounded-gf py-2 px-3 font-outfit text-xs text-gf-text bg-white w-full transition-all duration-200 focus:outline-none focus:border-gf-accent focus:ring-3 focus:ring-gf-accent/10"
            />
            <div className="text-[11px] text-gf-text3 mt-0.5">
              Profile will be at: <strong className="text-gf-accent font-semibold">gitflow.io/{username || 'ahmad_dev'}</strong>
            </div>
          </div>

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
              onChange={(e) => updateStrength(e.target.value)}
              placeholder="Min 8 characters" 
              className="border border-gf-border rounded-gf py-2 px-3 font-outfit text-xs text-gf-text bg-white w-full transition-all duration-200 focus:outline-none focus:border-gf-accent focus:ring-3 focus:ring-gf-accent/10"
            />
            <div className="strength-bar">
              <div 
                className="strength-fill" 
                style={{ width: `${strengthPercent}%`, backgroundColor: strengthColor }}
              ></div>
            </div>
            <div className="text-[11px] font-semibold mt-0.5" style={{ color: strengthColor }}>
              {strengthLabel}
            </div>
          </div>

          <label className="flex items-start gap-2 text-xs text-gf-text2 cursor-pointer select-none">
            <input type="checkbox" required className="w-3.5 h-3.5 mt-0.5 accent-gf-green-lt cursor-pointer rounded border-gf-border" />
            <span>
              I agree to the{' '}
              <a href="#" onClick={(e) => { e.preventDefault(); alert('Terms of Service'); }} className="text-gf-accent hover:underline">Terms of Service</a> &amp;{' '}
              <a href="#" onClick={(e) => { e.preventDefault(); alert('Privacy Policy'); }} className="text-gf-accent hover:underline">Privacy Policy</a>
            </span>
          </label>

          <button 
            type="submit" 
            className="w-full justify-center py-2.5 px-4 rounded-gf font-outfit text-xs font-bold bg-gf-green-lt text-white hover:bg-gf-green transition-all duration-150 shadow-md shadow-gf-green-lt/20 cursor-pointer flex items-center gap-1.5"
          >
            Create account
          </button>
        </form>

        <p className="text-center mt-6 text-xs text-gf-text3">
          Already have an account?{' '}
          <Link to="/signin" className="text-gf-accent hover:underline font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
