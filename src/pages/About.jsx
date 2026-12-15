import { Link } from 'react-router-dom'
import Header from '../components/Header'
import './About.css'

const coreValues = [
  {
    icon: '⚡',
    title: 'Efficiency Boost',
    desc: 'Streamlining material flow and production output'
  },
  {
    icon: '💰',
    title: 'Cost Reduction',
    desc: 'Wholesale value without compromising quality'
  },
  {
    icon: '🛡️',
    title: 'Enhanced Product Safety',
    desc: 'Reliable, safe handling across operations'
  },
  {
    icon: '⚙️',
    title: 'Customized Solutions',
    desc: 'Tailored to your exact industrial requirements'
  }
]

function About() {
  return (
    <>
      <Header />

      <main className="about-page">

        {/* Top Banner */}
        <section
          className="about-banner"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(24, 24, 24, 0.85) 0%, rgba(24, 24, 24, 0.65) 100%), url('/images/assemblyline.jpg')`
          }}
        >
          <div className="about-banner-inner">
            <div className="about-breadcrumb">
              <Link to="/">Home</Link> / <span>About Us</span>
            </div>
            <h1>About Conveyor Automation</h1>
            <p>A Unit of PACCO</p>
          </div>
        </section>

        {/* Welcome & Building Image Split Section */}
        <section className="about-story-section">
          <div className="about-story-grid">
            <div className="about-story-text">
              <span className="eyebrow">WELCOME TO PACCO AUTOMATION</span>
              <h2>Empowering Businesses Since 2014</h2>
              <p>
                Founded in 2014, Pacco Automation began as a small team of engineers with a big
                vision: to develop cutting-edge packaging solutions that would empower businesses
                to thrive in an increasingly competitive market.
              </p>
              <p>
                Over the years, we have grown and evolved, expanding our product range and
                refining our technologies to meet the ever-changing needs of our customers. At
                Pacco Automation, we are pioneers in the field of packaging machinery, dedicated
                to revolutionizing the way businesses package and deliver their products. With a
                relentless commitment to innovation, quality, and customer satisfaction, we have
                established ourselves as a trusted leader in the manufacturing industry.
              </p>
            </div>

            <div className="about-story-image">
              <img src="public/images/building.jpg" alt="PACCO Automation Facility" />
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="vision-mission-section">
          <div className="vm-grid">
            <div className="vm-card">
              <h3>Our Vision</h3>
              <p>
                We envision a world where every business has access to the latest and most
                efficient packing and material handling technology, contributing to streamlined
                operations and overall growth.
              </p>
            </div>

            <div className="vm-card">
              <h3>Our Mission</h3>
              <p>
                Our mission is to supply superior conveyor and packing machinery at competitive
                wholesale value, ensuring our clients receive maximum productivity without
                compromising on quality.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="core-values-section">
          <div className="values-heading">
            <span className="eyebrow">WHAT DRIVES US</span>
            <h2>Our Core Values</h2>
            <p>We integrate these core values into every part of our business to inspire positive impact.</p>
          </div>

          <div className="values-grid">
            {coreValues.map((val) => (
              <div className="value-card" key={val.title}>
                <div className="value-icon">{val.icon}</div>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Partner CTA Banner */}
        <section className="about-cta-banner">
          <div className="about-cta-inner">
            <div>
              <h2>Partner with PACCO Automation</h2>
              <p>Explore our customised conveyor and packaging machinery solutions.</p>
            </div>
            <div className="about-cta-buttons">
              <Link to="/products" className="cta-orange-btn">Explore Products</Link>
              <Link to="/contact" className="cta-outline-btn">Contact Us</Link>
            </div>
          </div>
        </section>

      </main>
    </>
  )
}

export default About
