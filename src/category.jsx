import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, ArrowUpRight, Inbox } from 'lucide-react'
import { SITE_DATA } from './data.js'
import './styles.css'

const { categories, profile } = SITE_DATA
const params = new URLSearchParams(window.location.search)
const catId = params.get('cat')
const initialQuery = params.get('q') || ''

function CategoryPage() {
  const [query, setQuery] = useState(initialQuery)
  const category = categories.find((c) => c.id === catId) || categories[0]
  const q = query.trim().toLowerCase()

  const tools = useMemo(() => {
    if (!q) return category.tools
    return category.tools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        (t.desc || '').toLowerCase().includes(q) ||
        (t.tags || []).some((tag) => tag.toLowerCase().includes(q))
    )
  }, [q, category])

  return (
    <div className="wrap">
      <nav className="nav">
        <a className="brand" href="./index.html">{profile.name}</a>
      </nav>

      <header className="cat-header">
        <a className="back" href="./index.html">
          <ArrowLeft size={14} strokeWidth={1.75} />
          返回
        </a>
        <h1>{category.name}</h1>
        <p>{category.desc}</p>
      </header>

      <div className="search-row">
        <input
          className="search"
          type="search"
          placeholder="在这个分类里搜索…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="section-head">
        <h2>工具</h2>
        <span>{tools.length} 个</span>
      </div>

      {tools.length > 0 ? (
        <div className="tool-list">
          {tools.map((t) => (
            <a className="tool-card" href={t.url} target="_blank" rel="noreferrer" key={t.url}>
              <div className="tool-head">
                <span className="tool-name">{t.name}</span>
                <span className="tool-open"><ArrowUpRight size={16} strokeWidth={1.75} /></span>
              </div>
              <p className="tool-desc">{t.desc}</p>
              <div className="tags">
                {(t.tags || []).map((tag) => <span className="tag" key={tag}>{tag}</span>)}
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-icon"><Inbox size={19} strokeWidth={1.5} /></span>
          <p>{q ? '这个分类里没有匹配的工具，换个关键词试试。' : '这个分类还没有工具。'}</p>
          {q && <button className="btn-link" onClick={() => setQuery('')}>清空搜索</button>}
        </div>
      )}

      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>
          推荐工具？发邮件给我 <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </span>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<CategoryPage />)
