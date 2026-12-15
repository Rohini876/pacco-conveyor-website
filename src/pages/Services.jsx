import { Link } from 'react-router-dom'
import Header from '../components/Header'
import './Services.css'

const robotSolutions = [
  {
    id: '01',
    title: 'Robotic Palletizing Systems',
    desc: 'Automated end-of-line carton, bag, and crate stacking onto pallets with high speed, accuracy, and zero manual strain.',
    features: ['Handles multiple SKU patterns', 'Integrates directly with roller & belt conveyors', '24/7 continuous high-speed cycle']
  },
  {
    id: '02',
    title: 'Pick & Place Automation',
    desc: 'High-precision delta and articulated robot arms integrated with conveyor lines for rapid sorting, loading, and packaging.',
    features: ['Vision-guided object detection', 'Gentle gripping for delicate products', 'Seamless line synchronization']
  },
  {
    id: '03',
    title: 'Robotic Case Packing',
    desc: 'Automated product collation and loading into corrugated boxes or crates directly from high-speed production conveyors.',
    features: ['Compact footprint for existing plants', 'Quick changeover for different box sizes', 'Reduces packaging labor costs']
  },
  {
    id: '04',
    title: 'Conveyor-Robot Line Integration',
    desc: 'Turnkey engineering combining PACCO conveyors, sensors, PLC controls, and industrial robots into one unified workflow.',
    features: ['Custom end-of-arm tooling (EOAT)', 'Safety fencing & light curtains included', 'On-site installation & operator training']
  }
]

function Services() {
  return (
    <>
      <Header />

      <main className="robot-page">
        {/* Top Banner */}
        <section
          className="robot-banner"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(22, 22, 22, 0.9) 0%, rgba(22, 22, 22, 0.72) 100%), url('/images/assemblyline.jpg')`
          }}
        >
          <div className="robot-banner-inner">
            <div className="robot-breadcrumb">
              <Link to="/">Home</Link> / <span>Robot Solutions</span>
            </div>
            <h1>Industrial Robot Solutions</h1>
            <p>Integrating smart robotics with PACCO conveyor systems for end-to-end factory automation.</p>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="robot-solutions-section">
          <div className="robot-heading">
            <span className="eyebrow">SMART FACTORY AUTOMATION</span>
            <h2>Robotic Material Handling &amp; Packaging</h2>
            <p>
              Combine our heavy-duty conveyor lines with precision industrial robotics to eliminate
              bottlenecks, boost throughput, and improve workplace safety.
            </p>
          </div>

          <div className="robot-grid">
            {robotSolutions.map((item) => (
              <div className="robot-card" key={item.id}>
                <span className="robot-num">{item.id}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <ul>
                  {item.features.map((feat, i) => (
                    <li key={i}>✓ {feat}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="robot-cta">
          <div>
            <h2>Looking to Automate Your Packaging or Palletizing Line?</h2>
            <p>Consult our Coimbatore automation engineers for a custom robot + conveyor layout.</p>
          </div>
          <Link to="/contact" className="robot-cta-btn">Request Automation Quote →</Link>
        </section>
      </main>
    </>
  )
}

export default Services
