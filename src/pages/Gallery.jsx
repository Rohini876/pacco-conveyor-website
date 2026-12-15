
import Header from '../components/Header'
import './Gallery.css'

function Gallery() {
  const categories = [
    'Belt Conveyor',
    'Roller Conveyor',
    'Chain Conveyor',
    'Assembly Line',
    'Material Handling',
    'Custom Conveyor Solutions'
  ]

  return (
    <>
      <Header />

      <main className="gallery-page">
        <section className="gallery-heading">
          <h1>Our Gallery</h1>
          <p>
            Explore our conveyor automation products and installations.
          </p>
        </section>

        <section className="gallery-grid">
          {categories.map((category, index) => (
            <div className="gallery-card" key={index}>
              <div className="gallery-placeholder">
                <span>Image Coming Soon</span>
              </div>

              <h2>{category}</h2>
            </div>
          ))}
        </section>
      </main>
    </>
  )
}

export default Gallery
