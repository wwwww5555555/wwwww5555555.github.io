import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Inbox } from 'lucide-react'
import HeroEffect from './HeroEffect.jsx'
import { SITE_DATA } from './data.js'
import './styles.css'

const { profile, categories } = SITE_DATA
const totalTools = categories.reduce((n, c) => n + c.tools.length, 0)

function App() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()

  const filtered = useMemo(() => {
    if (!q) return categories
    return categories
      .map((c) => ({
        ...c,
        tools: c.tools.filter(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            (t.desc || '').toLowerCase().includes(q) ||
            (t.tags || []).some((tag) => tag.toLowerCase().includes(q))
        ),
      }))
      .filter((c) => c.tools.length > 0)
  }, [q, categories])

  return (
    <>
      <div className="wrap">
        <nav className="nav">
          <a className="brand" href="./index.html">{profile.name}</a>
          <div className="nav-links">
            <a href="#tools">工具</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={`mailto:${profile.email}`}>联系</a>
          </div>
        </nav>
      </div>

      <div className="wrap">
        <header className="hero">
          <h1>我常用的插件与工具。</h1>
          <p className="hero-sub">
            {categories.length} 个分类，{totalTools} 个我实际在用的东西。
            涵盖 AI Agent Skills、插件与桌面/移动端小软件。
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#tools">
              浏览工具
            </a>
            <a className="btn-link" href={`mailto:${profile.email}`}>
              推荐一个工具 <ArrowUpRight size={14} strokeWidth={1.75} />
            </a>
          </div>

          <div className="stage">
            <div className="stage-bar">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
              <span className="stage-title">toolbox — live</span>
            </div>
            <div className="stage-canvas-wrap">
              <HeroEffect />
            </div>
          </div>
        </header>

        <div className="search-row" id="tools">
          <input
            className="search"
            type="search"
            placeholder="搜索工具、标签…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="section-head">
          <h2>分类</h2>
          <span>{filtered.length} 个</span>
        </div>

        <div className="grid">
          {filtered.map((c) => (
            <a className="cat-card" href={`./category.html?cat=${encodeURIComponent(c.id)}`} key={c.id}>
              <div className="cat-top">
                <h3 style={{ margin: 0 }}>{c.name}</h3>
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </div>
              <p style={{ marginTop: 8 }}>{c.desc}</p>
              <span className="cat-count">{c.tools.length} 个工具</span>
            </a>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon"><Inbox size={19} strokeWidth={1.5} /></span>
            <p>没有找到匹配的工具，换个关键词试试。</p>
            <button className="btn-link" onClick={() => setQuery('')}>清空搜索</button>
          </div>
        )}

        <footer className="footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>
            推荐工具？发邮件给我 <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </span>
        </footer>
      </div>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
