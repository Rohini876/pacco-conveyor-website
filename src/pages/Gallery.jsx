import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import './Gallery.css'

const galleryItems = [
  {
    type: 'video',
    title: 'Belt & Roller Conveyor Line',
    category: 'Conveyor Systems',
    src: '/videos/video1.mp4',
    desc: 'Smooth continuous material handling demonstration from our Coimbatore works.'
  },
  {
    type: 'video',
    title: 'Automated Assembly & Packaging Line',
    category: 'Automation',
    src: '/videos/video2.mp4',
    desc: 'Synchronized production flow engineered for high-speed factory output.'
  },
  {
    type: 'video',
    title: 'Heavy-Duty Material Handling',
    category: 'Conveyor Systems',
    src: '/videos/video3.mp4',
    desc: 'Custom conveyor system operating under industrial load conditions.'
  },
  {
    type: 'video',
    title: 'Factory Line Integration',
    category: 'Automation',
    src: '/videos/video4.mp4',
    desc: 'End-to-end automated movement built by Conveyor Automation – PACCO.'
  },
  {
    type: 'video',
    title: 'Heavy-Duty Material Handling',
    category: 'Conveyor Systems',
    src: '/videos/video5.mp4',
    desc: 'Custom conveyor system operating under industrial load conditions.'
  },
  {
    type: 'video',
    title: 'Heavy-Duty Material Handling',
    category: 'Conveyor Systems',
    src: '/videos/video6.mp4',
    desc: 'Custom conveyor system operating under industrial load conditions.'
  },
  {
    type: 'video',
    title: 'Heavy-Duty Material Handling',
    category: 'Conveyor Systems',
    src: '/videos/video7.mp4',
    desc: 'Custom conveyor system operating under industrial load conditions.'
  },
  {
    type: 'video',
    title: 'Heavy-Duty Material Handling',
    category: 'Conveyor Systems',
    src: '/videos/video8.mp4',
    desc: 'Custom conveyor system operating under industrial load conditions.'
  },
  {
    type: 'video',
    title: 'Heavy-Duty Material Handling',
    category: 'Conveyor Systems',
    src: '/videos/video9.mp4',
    desc: 'Custom conveyor system operating under industrial load conditions.'
  },
  {
    type: 'video',
    title: 'Heavy-Duty Material Handling',
    category: 'Conveyor Systems',
    src: '/videos/video10.mp4',
    desc: 'Custom conveyor system operating under industrial load conditions.'
  },
  {
    type: 'video',
    title: 'Heavy-Duty Material Handling',
    category: 'Conveyor Systems',
    src: '/videos/video11.mp4',
    desc: 'Custom conveyor system operating under industrial load conditions.'
  },
  {
    type: 'image',
    title: 'Expandable Conveyor System',
    category: 'Machines',
    src: '/images/expandable-conveyor.png',
    desc: 'Retractable accordion roller conveyor for fast warehouse dispatch.'
  },
  {
    type: 'image',
    title: 'Printing & Coding Conveyor',
    category: 'Machines',
    src: '/images/printing-conveyor.png',
    desc: 'Vibration-free belt conveyor built for batch coding and inkjet printing.'
  },
  {
    type: 'image',
    title: 'Stacker Conveyor 360',
    category: 'Machines',
    src: '/images/stacker-conveyor.png',
    desc: '360-degree radial stacking conveyor for bulk material handling.'
  }
  
]

function Gallery() {
  const [filter, setFilter] = useState('all')

  const filteredItems = galleryItems.filter((item) => {
    if (filter === 'all') return true
    return item.type === filter
  })

  return (
    <>
      <Header />

      <main className="gallery-page">
        <section
          className="gallery-banner"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(22, 22, 22, 0.9), rgba(22, 22, 22, 0.72)), url('/images/hero1.jpg')`
          }}
        >
          <div className="gallery-banner-inner">
            <div className="gallery-breadcrumb">
              <Link to="/">Home</Link> / <span>Gallery</span>
            </div>
            <h1>Project &amp; Machinery Gallery</h1>
            <p>
              Watch our conveyor systems and automated lines in live operation at our
              Coimbatore facility and client plants.
            </p>
          </div>
        </section>

        <section className="gallery-main">
          {/* Filter Tabs */}
          <div className="gallery-tabs">
            <button
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All ({galleryItems.length})
            </button>
            <button
              className={filter === 'video' ? 'active' : ''}
              onClick={() => setFilter('video')}
            >
              Working Videos (4)
            </button>
            <button
              className={filter === 'image' ? 'active' : ''}
              onClick={() => setFilter('image')}
            >
              Machine Photos (3)
            </button>
          </div>

          {/* Media Grid */}
          <div className="gallery-grid">
            {filteredItems.map((item, idx) => (
              <div className="gallery-card" key={idx}>
                <div className="gallery-media">
                  {item.type === 'video' ? (
                    <video src={item.src} controls muted loop playsInline />
                  ) : (
                    <img src={item.src} alt={item.title} />
                  )}
                  <span className="media-badge">
                    {item.type === 'video' ? '▶ VIDEO' : '📷 PHOTO'}
                  </span>
                </div>
                <div className="gallery-card-body">
                  <span className="gallery-cat">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}

export default Gallery
