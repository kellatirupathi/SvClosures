import { useState } from 'react'
import { galleryItems, galleryCategories, images } from '../data/siteConfig'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Thumb from '../components/Thumb'
import CTABand from '../components/CTABand'
import './pages.css'
import './Gallery.css'

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const items = filter === 'All' ? galleryItems : galleryItems.filter((g) => g.category === filter)

  return (
    <>
      <PageHeader
        image={images.qcLab}
        crumb="Gallery"
        eyebrow="Gallery"
        title="Inside our facility, machinery & products"
        subtitle="A visual look at where and how we manufacture — the floor, the lines, the quality lab and the closures themselves."
      />

      <section className="section">
        <div className="container">
          <div className="gallery__filters" role="tablist" aria-label="Filter gallery">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={filter === cat}
                className={`gallery__filter ${filter === cat ? 'is-active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="gallery__grid">
            {items.map((g, i) => (
              <Reveal className="gallery__item" key={g.id} delay={(i % 3) * 60}>
                <Thumb label={g.label} category={g.category} image={g.image} ratio="1 / 1" />
              </Reveal>
            ))}
          </div>

          {items.length === 0 && (
            <p style={{ textAlign: 'center', marginTop: '2rem' }}>No items in this category yet.</p>
          )}

          <p className="gallery__note">
            <em>Team note: these are license-clear stock photos. During Discovery, replace the URLs in <code>siteConfig.js</code> (the <code>images</code> object) with Sv Closures' own factory, product and team photos.</em>
          </p>
        </div>
      </section>

      <CTABand />
    </>
  )
}
