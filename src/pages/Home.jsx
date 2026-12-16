
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import './Home.css'


const products = [
 
  {
    name: 'Expandable Conveyor',
    slug: 'expandable-conveyor',
    image: '/images/expandable-conveyor.png',
    text: 'Accordion-style retractable roller conveyors for quick warehouse dispatch and compact storage.'
  },
  {
    name: 'Printing Conveyor',
    slug: 'printing-conveyor',
    image: '/images/printing-conveyor.png',
    text: 'Stable, vibration-free belt conveyors designed for batch coding, inkjet printing, and labeling.'
  },
  {
    name: 'Stacker Conveyor 360',
    slug: 'stacker-conveyor-360',
    image: '/images/stacker-conveyor.png',
    text: '360-degree radial stacking conveyors for high-volume bulk material stockpiling and handling.'
  }
]

function Home() {
  return (
    <>
      <Header />

      <main className="home-page">

        {/* Hero Section */}
        <section
          className="hero-section"
          style={{
            backgroundImage: `linear-gradient(
              90deg,
              rgba(24, 24, 24, 0.92) 0%,
              rgba(24, 24, 24, 0.78) 60%,
              rgba(24, 24, 24, 0.65) 100%
            ), url('/images/building.png')`
          }}
        >
          <div className="hero-inner">
            <div className="hero-text">

              <span className="eyebrow">
                CONVEYOR AUTOMATION • A UNIT OF PACCO
              </span>

              <h1>
                Smart Movement.<br />
                <span>Better Productivity.</span>
              </h1>

              <p>
                Custom-engineered belt, roller, and chain conveyor systems built in Coimbatore
                for seamless factory automation, faster material handling, and reliable dealer
                supply across India.
              </p>

              <div className="hero-actions">
                <Link to="/contact" className="primary-btn">
                  Get a Quote <span>→</span>
                </Link>

                <Link to="/products" className="outline-btn">
                  Explore Products
                </Link>
              </div>

            </div>
            <div className="google-review-card">
  <div className="google-review-header">
    <span className="google-g">G</span>
    <span>Google Reviews</span>
  </div>

  <h2>4.9 <span>★ ★ ★ ★ ★</span></h2>

  <p>Based on 444 customer reviews</p>

  <a
    href="https://maps.app.goo.gl/Hij1pDwE9psXsatG8"
    target="_blank"
    rel="noopener noreferrer"
  >
    View All Reviews →
  </a>
</div>
          </div>

          <div className="hero-bottom-label">
            CONVEYOR AUTOMATION — A UNIT OF PACCO
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          {[
            ['20+', 'Years of Experience'],
            ['100K+', 'Successful Delivery'],
            ['24/7', 'Customer Support'],
            ['100%', 'Quality Products']
          ].map(([number, label]) => (
            <div className="stat-item" key={number}>
              <h2>{number}</h2>
              <p>{label}</p>
            </div>
          ))}
        </section>

        {/* About Section */}
        <section className="about-section">

          <div className="about-label">
            <span className="eyebrow">WHO WE ARE</span>

            <h2>
              Customised Conveyor Manufacturing Built for Industry &amp; Dealers.
            </h2>
          </div>

          <div className="about-content">
            <p>
              Conveyor Automation – A Unit of PACCO (a product unit of Intero) designs and
              manufactures heavy-duty material handling systems in Coimbatore. Backed by
              over two decades of engineering expertise, we partner with industrial plants
              and dealer networks to deliver custom conveyor lines that reduce manual labor,
              maximize floor efficiency, and ensure dependable uptime.
            </p>

            <Link to="/about" className="text-btn">
              Discover Our Company →
            </Link>
          </div>

        </section>

        {/* Products Section */}
        <section className="products-section">

          <div className="section-heading">
            <div>
              <span className="eyebrow">WHAT WE OFFER</span>
              <h2>Our Products</h2>
            </div>

            <Link to="/products" className="text-btn">
              View All Products →
            </Link>
          </div>

          <div className="product-grid">
            {products.map((product, index) => (
              <Link
                to={`/products/${product.slug}`}
                className="product-card"
                key={product.slug}
              >
                <div className="product-card-img">
                  <img src={product.image} alt={product.name} />

                  <span className="product-badge">
                    {index + 1 < 10 ? `0${index + 1}` : index + 1}
                  </span>
                </div>

                <div className="product-card-content">
                  <h3>{product.name}</h3>
                  <p>{product.text}</p>

                  <span className="product-details-link">
                    Explore Solution →
                  </span>
                </div>
              </Link>
            ))}
          </div>

        </section>
                {/* Video Showcase Section - 4 Videos */}
        <section className="videos-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">MACHINES IN ACTION</span>
              <h2>Conveyor &amp; Automation Videos</h2>
            </div>
          </div>

          <div className="videos-grid">
            <div className="video-card">
              <video src="/videos/video1.mp4" controls autoPlay loop muted playsInline />
              <div className="video-info">
                <h3>Belt &amp; Roller Conveyor Line</h3>
                <p>Continuous material handling demonstration from our Coimbatore facility.</p>
              </div>
            </div>

            <div className="video-card">
              <video src="/videos/video2.mp4" controls autoPlay loop muted playsInline />
              <div className="video-info">
                <h3>Automated Assembly &amp; Packaging</h3>
                <p>High-speed production flow designed for maximum plant efficiency.</p>
              </div>
            </div>
          </div>
        </section>


        {/* Contact CTA Banner */}
        <section className="contact-banner">

          <div>
            <span className="eyebrow">LET'S WORK TOGETHER</span>

            <h2>Have a Conveyor Requirement?</h2>

            <p>
              Talk to our engineering team for custom layouts, dealer pricing, and quick quotes.
            </p>
          </div>

          <Link to="/contact" className="primary-btn">
            Contact Our Team →
          </Link>

        </section>

      </main>
    </>
  )
}

export default Home
