import React, { useState } from 'react'
import cesaLogo from '../assets/cesa-logo.png'

const ADMIN_PASSWORD = 'Bond442@love1'

export default function LoginPage({ onLogin }) {
  const [pwd, setPwd]         = useState('')
  const [err, setErr]         = useState('')
  const [loading, setLoading] = useState(false)
  const [imgError, setImgError] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      if (pwd === ADMIN_PASSWORD) { onLogin() }
      else { setErr('Incorrect password.'); setLoading(false) }
    }, 600)
  }

  return (
    <div style={s.page}>
      <div style={s.card}>

        {/* Logo */}
        <div style={s.logoWrap}>
          {!imgError ? (
            <img
              src={cesaLogo}
              alt="CESA"
              style={s.logoImg}
              onError={() => setImgError(true)}
            />
          ) : (
            // Fallback if image not uploaded yet
            <div style={s.logoFallback}>
              CE<span style={{ color: '#00ff88' }}>SA</span>
            </div>
          )}
        </div>

        <h1 style={s.title}>CESA Admin Dashboard</h1>
        <p style={s.sub}>Chamber of Engineering Students Association · UMaT</p>

        <form onSubmit={handleSubmit} style={{ marginTop: 28, width: '100%' }}>
          <div className="form-group">
            <label>Admin Password</label>
            <input
              type="password"
              value={pwd}
              onChange={e => { setPwd(e.target.value); setErr('') }}
              placeholder="Enter password"
              autoFocus
            />
            {err && <p style={s.err}>{err}</p>}
          </div>
          <button
            type="submit"
            className="btn btn-gold"
            style={{ width: '100%', justifyContent: 'center', marginTop: 8, padding: 13 }}
            disabled={loading}
          >
            {loading ? <span className="spinner" /> : '🔓 Unlock Dashboard'}
          </button>
        </form>

        <p style={s.hint}>CESA · Geomatic Engineering, UMaT</p>
      </div>
    </div>
  )
}

const s = {
  page: {
    position: 'fixed',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'transparent',
    padding: 24,
    zIndex: 10,
  },
  card: {
    background: 'rgba(8,18,9,0.45)',
    backdropFilter: 'blur(32px) saturate(180%)',
    WebkitBackdropFilter: 'blur(32px) saturate(180%)',
    border: '1px solid rgba(0,255,136,0.15)',
    borderRadius: 24,
    padding: '40px 36px',
    width: '100%',
    maxWidth: 420,
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 24px 64px rgba(0,0,0,0.3), inset 0 1px 0 rgba(0,255,136,0.1)',
  },
  logoWrap: {
    width: 100, height: 100,
    borderRadius: 50,
    overflow: 'hidden',
    border: '3px solid rgba(0,255,136,0.5)',
    marginBottom: 20,
    backgroundColor: '#081209',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImg:      { width: '100%', height: '100%', objectFit: 'cover' },
  logoFallback: { fontSize: 24, fontWeight: 800, color: '#eafff2' },
  title: { fontSize: 20, fontWeight: 800, color: '#eafff2', margin: 0 },
  sub:   { fontSize: 13, color: '#6ea88a', marginTop: 6 },
  err:   { color: '#f87171', fontSize: 12, marginTop: 6, textAlign: 'left' },
  hint:  { fontSize: 11, color: '#3a6b52', marginTop: 28 },
}
