'use client'

import { useState, useRef } from 'react'

const NICHES = [
  { id: 'real-estate', label: 'Real Estate', icon: '🏠' },
  { id: 'recruiting', label: 'Recruiting', icon: '🎯' },
  { id: 'saas', label: 'SaaS / Tech', icon: '⚡' },
  { id: 'freelance', label: 'Freelance', icon: '💼' },
  { id: 'general', label: 'General', icon: '✉️' },
]

const TONES = [
  { id: 'casual', label: 'Casual', desc: 'Warm & conversational' },
  { id: 'professional', label: 'Professional', desc: 'Polished & confident' },
  { id: 'bold', label: 'Bold', desc: 'Direct & high-energy' },
]

const OUTPUT_TYPES = [
  { id: 'email', label: 'Cold Email' },
  { id: 'linkedin', label: 'LinkedIn DM' },
  { id: 'twitter', label: 'X / Twitter DM' },
]

const EXAMPLE_PROSPECT = `Name: Marcus Webb
Title: Director of Sales Operations
Company: Buildflow (Series B construction tech startup, ~120 employees)
Location: Austin, TX
Recent LinkedIn activity: Posted about struggling to get SDR ramp time under 90 days. Commented on a thread about AI in sales workflows. Has been at Buildflow for 8 months.
Background: Previously VP Sales at a logistics SaaS, 12 years in sales leadership.`

const EXAMPLE_SENDER = `Name: Sarah Chen
Company: QuotaIQ
What you do: AI coaching platform that cuts SDR ramp time by 40%
Why reaching out: Their ramp time post resonated — we solve exactly that`

export default function Home() {
  const [prospectInfo, setProspectInfo] = useState('')
  const [senderInfo, setSenderInfo] = useState('')
  const [niche, setNiche] = useState('general')
  const [tone, setTone] = useState('professional')
  const [outputType, setOutputType] = useState('email')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [showSender, setShowSender] = useState(false)
  const [count, setCount] = useState(0)
  const resultRef = useRef<HTMLDivElement>(null)

  const generate = async () => {
    if (!prospectInfo.trim()) {
      setError('Paste some info about your prospect to get started.')
      return
    }
    setError('')
    setLoading(true)
    setResult('')

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prospectInfo, senderInfo, niche, tone, outputType }),
      })
      const data = await res.json()
      if (data.error) { setError(data.error); return }
      setResult(data.message)
      setCount(c => c + 1)
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    } catch {
      setError('Something went wrong. Check your API key and try again.')
    } finally {
      setLoading(false)
    }
  }

  const copy = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const loadExample = () => {
    setProspectInfo(EXAMPLE_PROSPECT)
    setSenderInfo(EXAMPLE_SENDER)
    setShowSender(true)
    setNiche('saas')
    setTone('bold')
    setOutputType('linkedin')
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>

      {/* Header */}
      <header style={{
        borderBottom: '1px solid var(--border)',
        padding: '0 24px',
        height: 56,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        background: 'rgba(10,10,11,0.9)',
        backdropFilter: 'blur(12px)',
        zIndex: 50,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14,
          }}>✦</div>
          <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: '-0.02em' }}>ReachCraft</span>
          <span style={{
            fontSize: 10, fontWeight: 500, padding: '2px 7px',
            background: 'var(--accent-dim)', color: 'var(--accent-hover)',
            borderRadius: 4, border: '1px solid var(--accent-border)',
            letterSpacing: '0.05em',
          }}>BETA</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {count > 0 && (
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {count} message{count !== 1 ? 's' : ''} generated
            </span>
          )}
          <button style={{
            fontSize: 13, padding: '6px 14px',
            background: 'var(--accent)', color: '#fff',
            border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 500,
          }}>
            Upgrade to Pro
          </button>
        </div>
      </header>

      <main style={{ maxWidth: 760, margin: '0 auto', padding: '40px 24px 80px' }}>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h1 style={{
            fontSize: 'clamp(28px, 5vw, 42px)',
            fontWeight: 600,
            letterSpacing: '-0.04em',
            lineHeight: 1.15,
            margin: '0 0 14px',
            background: 'linear-gradient(135deg, #f4f4f5 0%, #a1a1aa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Cold outreach that<br />doesn't sound cold.
          </h1>
          <p style={{ fontSize: 16, color: 'var(--text-secondary)', margin: '0 0 20px', lineHeight: 1.6 }}>
            Paste prospect info → get a hyper-personalized message in seconds.<br />
            No templates. No <span style={{ fontStyle: 'italic' }}>"I hope this finds you well."</span>
          </p>
          <button onClick={loadExample} style={{
            fontSize: 13, color: 'var(--accent-hover)',
            background: 'var(--accent-dim)', border: '1px solid var(--accent-border)',
            borderRadius: 8, padding: '7px 14px', cursor: 'pointer',
          }}>
            Load example →
          </button>
        </div>

        {/* Settings Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 24 }}>
          {/* Niche */}
          <div>
            <label style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
              Your Industry
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {NICHES.map(n => (
                <button key={n.id} onClick={() => setNiche(n.id)} style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '7px 10px', borderRadius: 8, cursor: 'pointer',
                  fontSize: 13, textAlign: 'left',
                  background: niche === n.id ? 'var(--accent-dim)' : 'transparent',
                  border: niche === n.id ? '1px solid var(--accent-border)' : '1px solid transparent',
                  color: niche === n.id ? 'var(--accent-hover)' : 'var(--text-secondary)',
                  transition: 'all 0.15s',
                }}>
                  <span>{n.icon}</span> {n.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tone */}
          <div>
            <label style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
              Tone
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {TONES.map(t => (
                <button key={t.id} onClick={() => setTone(t.id)} style={{
                  padding: '7px 10px', borderRadius: 8, cursor: 'pointer',
                  fontSize: 13, textAlign: 'left',
                  background: tone === t.id ? 'var(--accent-dim)' : 'transparent',
                  border: tone === t.id ? '1px solid var(--accent-border)' : '1px solid transparent',
                  color: tone === t.id ? 'var(--accent-hover)' : 'var(--text-secondary)',
                  transition: 'all 0.15s',
                }}>
                  <div style={{ fontWeight: tone === t.id ? 500 : 400 }}>{t.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{t.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Output type */}
          <div>
            <label style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
              Output Format
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {OUTPUT_TYPES.map(o => (
                <button key={o.id} onClick={() => setOutputType(o.id)} style={{
                  padding: '7px 10px', borderRadius: 8, cursor: 'pointer',
                  fontSize: 13, textAlign: 'left',
                  background: outputType === o.id ? 'var(--accent-dim)' : 'transparent',
                  border: outputType === o.id ? '1px solid var(--accent-border)' : '1px solid transparent',
                  color: outputType === o.id ? 'var(--accent-hover)' : 'var(--text-secondary)',
                  transition: 'all 0.15s',
                }}>
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Prospect Info Input */}
        <div style={{ marginBottom: 16 }}>
          <label style={{
            fontSize: 11, color: 'var(--text-muted)', fontWeight: 500,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            display: 'flex', justifyContent: 'space-between', marginBottom: 8,
          }}>
            <span>Prospect info</span>
            <span style={{ color: 'var(--text-muted)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>
              LinkedIn bio, job title, recent posts, company info — anything
            </span>
          </label>
          <textarea
            value={prospectInfo}
            onChange={e => setProspectInfo(e.target.value)}
            placeholder={"Name: Alex Torres\nTitle: Head of Growth @ Momentum Labs\nRecently posted about Q2 pipeline struggles...\n\nAnything you know about them works."}
            rows={7}
            style={{
              width: '100%', padding: '14px 16px',
              background: 'var(--bg-input)',
              border: '1px solid var(--border)',
              borderRadius: 12, color: 'var(--text-primary)',
              fontSize: 14, lineHeight: 1.6, resize: 'vertical',
              fontFamily: 'inherit',
              transition: 'border-color 0.15s',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--border-hover)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </div>

        {/* Sender Info (collapsible) */}
        <div style={{ marginBottom: 24 }}>
          <button onClick={() => setShowSender(!showSender)} style={{
            fontSize: 13, color: 'var(--text-secondary)',
            background: 'transparent', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6, padding: 0,
            marginBottom: showSender ? 10 : 0,
          }}>
            <span style={{ fontSize: 10, transition: 'transform 0.15s', transform: showSender ? 'rotate(90deg)' : 'rotate(0deg)', display: 'inline-block' }}>▶</span>
            {showSender ? 'Hide' : 'Add'} your info (optional but improves results)
          </button>
          {showSender && (
            <textarea
              value={senderInfo}
              onChange={e => setSenderInfo(e.target.value)}
              placeholder={"Name: Steven Bristol\nCompany: Bristol Realty\nWhat you do: Help homeowners sell faster with less stress\nWhy reaching out: Noticed their neighborhood has 3 listings sitting — I have a buyer..."}
              rows={4}
              style={{
                width: '100%', padding: '14px 16px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border)',
                borderRadius: 12, color: 'var(--text-primary)',
                fontSize: 14, lineHeight: 1.6, resize: 'vertical',
                fontFamily: 'inherit',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--border-hover)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
          )}
        </div>

        {/* Error */}
        {error && (
          <div style={{
            padding: '12px 16px', borderRadius: 10,
            background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
            color: '#f87171', fontSize: 14, marginBottom: 16,
          }}>
            {error}
          </div>
        )}

        {/* Generate Button */}
        <button
          onClick={generate}
          disabled={loading}
          style={{
            width: '100%', padding: '14px',
            background: loading ? 'var(--accent-dim)' : 'var(--accent)',
            border: loading ? '1px solid var(--accent-border)' : 'none',
            borderRadius: 12, color: loading ? 'var(--accent-hover)' : '#fff',
            fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
            letterSpacing: '-0.01em', transition: 'all 0.2s',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}
        >
          {loading ? (
            <>
              <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>◐</span>
              Crafting your message...
            </>
          ) : (
            '✦ Generate Message'
          )}
        </button>

        {/* Result */}
        {result && (
          <div ref={resultRef} style={{
            marginTop: 32,
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            overflow: 'hidden',
            animation: 'fadeIn 0.3s ease',
          }}>
            <div style={{
              padding: '12px 16px',
              borderBottom: '1px solid var(--border)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)' }} />
                <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>
                  Generated {OUTPUT_TYPES.find(o => o.id === outputType)?.label}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={generate} style={{
                  fontSize: 12, padding: '5px 12px',
                  background: 'transparent', border: '1px solid var(--border)',
                  borderRadius: 8, color: 'var(--text-secondary)', cursor: 'pointer',
                }}>
                  Regenerate
                </button>
                <button onClick={copy} style={{
                  fontSize: 12, padding: '5px 12px',
                  background: copied ? 'var(--success-dim)' : 'var(--accent-dim)',
                  border: copied ? '1px solid rgba(52,211,153,0.3)' : '1px solid var(--accent-border)',
                  borderRadius: 8,
                  color: copied ? 'var(--success)' : 'var(--accent-hover)',
                  cursor: 'pointer', fontWeight: 500,
                }}>
                  {copied ? '✓ Copied' : 'Copy'}
                </button>
              </div>
            </div>
            <div style={{
              padding: '20px 20px',
              fontSize: 14, lineHeight: 1.8,
              color: 'var(--text-primary)',
              whiteSpace: 'pre-wrap',
              fontFamily: outputType === 'email' ? 'inherit' : 'var(--font-sans)',
            }}>
              {result}
            </div>
          </div>
        )}

        {/* Footer tips */}
        {!result && (
          <div style={{ marginTop: 40, padding: '20px', background: 'var(--bg-card)', borderRadius: 12, border: '1px solid var(--border)' }}>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: '0 0 10px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Pro tips
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                ['More context = better output', 'Paste their LinkedIn bio, a recent post, or even just their job title + company.'],
                ['No LinkedIn? No problem', "Type what you know: their role, company size, a challenge they've mentioned."],
                ['Use your info too', 'Adding why YOU\'re reaching out dramatically sharpens the message.'],
                ['Try all three tones', 'Generate the same prospect 3x with different tones. Pick your favorite.'],
              ].map(([title, desc]) => (
                <div key={title} style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
                  <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', margin: '0 0 4px' }}>{title}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  )
}
