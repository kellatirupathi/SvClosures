import { useState } from 'react'
import './Thumb.css'

/**
 * Image tile with graceful fallback.
 * - If `image` is provided, renders a real <img> (lazy-loaded).
 * - If no image (or it fails to load), falls back to a decorative gradient
 *   "closure" motif so the layout never breaks.
 *
 * TEAM: pass real photo URLs/paths via the `image` prop (already wired from
 * siteConfig.images). Swap those URLs for the client's own photos.
 */
const palettes = [
  ['#0e2a47', '#2f74c0'],
  ['#143963', '#3a8fd0'],
  ['#1d4e85', '#5aa0dc'],
  ['#0a1f36', '#1d4e85'],
  ['#16365c', '#4a90d9'],
]

function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h
}

export default function Thumb({ label, category, image, ratio = '4 / 3', icon = true, priority = false }) {
  const [failed, setFailed] = useState(false)
  const [a, b] = palettes[hash(label) % palettes.length]
  const showImage = image && !failed

  return (
    <div
      className={`thumb ${showImage ? 'thumb--img' : ''}`}
      style={{ aspectRatio: ratio, '--a': a, '--b': b }}
      role="img"
      aria-label={label}
    >
      {showImage ? (
        <img
          className="thumb__img"
          src={image}
          alt={label}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchpriority={priority ? 'high' : 'auto'}
          onError={() => setFailed(true)}
        />
      ) : (
        icon && (
          <svg className="thumb__motif" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="42" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="5" />
            <circle cx="60" cy="60" r="26" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="3" />
            <circle cx="60" cy="60" r="10" fill="rgba(245,166,35,.95)" />
            {Array.from({ length: 12 }).map((_, i) => {
              const ang = (i / 12) * Math.PI * 2
              const x1 = 60 + Math.cos(ang) * 42
              const y1 = 60 + Math.sin(ang) * 42
              const x2 = 60 + Math.cos(ang) * 50
              const y2 = 60 + Math.sin(ang) * 50
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,.4)" strokeWidth="4" strokeLinecap="round" />
            })}
          </svg>
        )
      )}
      {category && <span className="thumb__tag">{category}</span>}
      <span className="thumb__label">{label}</span>
    </div>
  )
}
