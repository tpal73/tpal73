import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function AdminDashboard() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [pw, setPw] = useState('')
  const [auth, setAuth] = useState(false)

  const login = () => {
    if (pw === import.meta.env.VITE_ADMIN_PW || pw === 'tarak2025') {
      setAuth(true)
      fetchMessages()
    } else {
      toast.error('Incorrect password.')
    }
  }

  const fetchMessages = async () => {
    try {
      const res = await axios.get('/api/messages')
      setMessages(res.data)
    } catch { toast.error('Could not load messages.') }
    finally { setLoading(false) }
  }

  if (!auth) return (
    <div style={{ marginTop: 60, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f2f5fb' }}>
      <div style={{ background: '#fff', border: '2px solid #1b2a4a', borderRadius: 4, padding: 48, maxWidth: 400, width: '100%' }}>
        <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 800, color: '#1b2a4a', marginBottom: 8 }}>Admin Dashboard</div>
        <p style={{ fontSize: 15, color: '#444', marginBottom: 24, fontStyle: 'italic' }}>Enter your admin password to continue.</p>
        <input type="password" placeholder="Admin password" value={pw} onChange={e => setPw(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && login()}
          style={{ width: '100%', fontFamily: 'Source Serif 4,serif', fontSize: 16, padding: '12px 16px', border: '1.5px solid #bbb', borderRadius: 3, marginBottom: 16, outline: 'none' }} />
        <button onClick={login} style={{ width: '100%', fontFamily: 'JetBrains Mono,monospace', fontSize: 13, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', background: '#1b2a4a', color: '#fff', border: 'none', padding: '14px 0', borderRadius: 3, cursor: 'pointer' }}>
          Enter Dashboard
        </button>
      </div>
    </div>
  )

  return (
    <div style={{ marginTop: 60, minHeight: '100vh', padding: '48px 56px', background: '#f2f5fb' }}>
      <div style={{ fontFamily: 'Playfair Display,serif', fontSize: 36, fontWeight: 800, color: '#1b2a4a', marginBottom: 8 }}>Admin Dashboard</div>
      <p style={{ fontSize: 15, color: '#444', fontStyle: 'italic', marginBottom: 40 }}>Manage messages, uploads, and site content.</p>

      <div style={{ fontFamily: 'Playfair Display,serif', fontSize: 24, fontWeight: 800, color: '#1b2a4a', marginBottom: 20 }}>
        Contact Messages ({messages.length})
      </div>

      {loading ? <p>Loading messages...</p> : messages.length === 0 ? (
        <div style={{ background: '#fff', border: '1.5px solid #bbb', borderRadius: 4, padding: 32, textAlign: 'center', color: '#888', fontStyle: 'italic' }}>
          No messages yet. When visitors write to you, they will appear here.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {messages.map(msg => (
            <div key={msg._id} style={{ background: '#fff', border: '1.5px solid #bbb', borderRadius: 4, padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <div>
                  <div style={{ fontFamily: 'Playfair Display,serif', fontSize: 18, fontWeight: 700, color: '#1b2a4a' }}>{msg.name}</div>
                  <div style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 12, color: '#444' }}>{msg.email}</div>
                  {msg.subject && <div style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 11, color: '#777', marginTop: 2 }}>Re: {msg.subject}</div>}
                </div>
                <div style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 11, color: '#999' }}>
                  {new Date(msg.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
              </div>
              <p style={{ fontSize: 15, color: '#1a1a1a', lineHeight: 1.8 }}>{msg.message}</p>
              <a href={`mailto:${msg.email}`} style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 11, color: '#1b2a4a', borderBottom: '1px solid #1b2a4a', textDecoration: 'none', display: 'inline-block', marginTop: 12, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Reply ↗
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
