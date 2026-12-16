
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import './Schemes.css'

const schemesList = [
  {
    code: 'CENTRAL GOVT',
    logo: '/images/india-emblem.png',
    name: 'PMEGP (Prime Minister’s Employment Generation Programme)',
    benefit: '15% to 35% Capital Subsidy',
    limit: 'Project Cost up to ₹50 Lakhs (Manufacturing)',
    desc: 'Financial subsidy for setting up new manufacturing and packaging units, covering conveyor and automation machinery.',
    eligibility: 'New micro enterprises and individual entrepreneurs above 18 years.'
  },
  {
    code: 'CENTRAL GOVT',
    logo: '/images/india-emblem.png',
    name: 'CGTMSE (Credit Guarantee Fund Trust for MSEs)',
    benefit: 'Collateral-Free Machinery Loan',
    limit: 'Credit Guarantee up to ₹5 Crore',
    desc: 'Enables eligible MSMEs to avail bank loans without third-party collateral, subject to scheme conditions.',
    eligibility: 'Eligible Micro and Small Enterprises.'
  },
  {
    code: 'TAMIL NADU GOVT',
    logo: '/images/tn-emblem.png',
    name: 'NEEDS (New Entrepreneur-cum-Enterprise Development Scheme)',
    benefit: '25% Capital Subsidy + 3% Interest Subvention',
    limit: 'Subsidy up to ₹75 Lakhs',
    desc: 'Supports eligible first-generation entrepreneurs establishing manufacturing businesses in Tamil Nadu.',
    eligibility: 'Eligible first-generation entrepreneurs in Tamil Nadu.'
  },
  {
    code: 'TAMIL NADU GOVT',
    logo: '/images/tn-emblem.png',
    name: 'TN MSME Capital Subsidy & Technology Upgradation',
    benefit: '25% Subsidy on Plant & Machinery',
    limit: 'As per TN MSME Policy Norms',
    desc: 'Supports eligible manufacturing enterprises investing in plant, machinery and technology improvements.',
    eligibility: 'Eligible manufacturing Micro and Small Enterprises in Tamil Nadu.'
  },
  {
    code: 'CENTRAL GOVT',
    logo: '/images/india-emblem.png',
    name: 'PMMY – Mudra Loan (Tarun / Tarun Plus)',
    benefit: 'Business Equipment Loan',
    limit: 'Loans up to ₹20 Lakhs',
    desc: 'Provides financial support to eligible small businesses for business and equipment requirements.',
    eligibility: 'Eligible small business owners and entrepreneurs.'
  },
  {
    code: 'CENTRAL GOVT',
    logo: '/images/india-emblem.png',
    name: 'MSME Sustainable (ZED) Certification Scheme',
    benefit: 'Subsidy on Certification & Support',
    limit: 'As per applicable scheme guidelines',
    desc: 'Encourages MSMEs to adopt quality manufacturing practices and improve production processes.',
    eligibility: 'Eligible Udyam-registered MSMEs.'
  }
]

function SchemeCard({ scheme }) {
  return (
    <article className="scheme-card">
      <div className="scheme-logo-box">
        <img src={scheme.logo} alt={scheme.code} />
        <span>{scheme.code}</span>
      </div>

      <div className="scheme-content-box">
        <h3>{scheme.name}</h3>

        <div className="scheme-highlights">
          <div>
            <span>Key Benefit</span>
            <strong>{scheme.benefit}</strong>
          </div>

          <div>
            <span>Maximum Limit</span>
            <strong>{scheme.limit}</strong>
          </div>
        </div>

        <p className="scheme-description">{scheme.desc}</p>

        <p className="scheme-eligibility">
          <strong>Eligibility:</strong> {scheme.eligibility}
        </p>

        <Link to="/contact" className="scheme-quote-btn">
          Get Quotation for Scheme Filing →
        </Link>
      </div>
    </article>
  )
}

function Schemes() {
  const centralSchemes = schemesList.filter(
    scheme => scheme.code === 'CENTRAL GOVT'
  )

  const tamilNaduSchemes = schemesList.filter(
    scheme => scheme.code === 'TAMIL NADU GOVT'
  )

  return (
    <>
      <Header />

      <main className="schemes-page">

        <section className="schemes-hero">
          <div className="schemes-hero-content">
            <span>GOVERNMENT SUPPORT FOR BUSINESSES</span>
            <h1>MSME Government Schemes</h1>
            <p>
              Explore Central and Tamil Nadu Government schemes
              that support eligible manufacturing businesses,
              machinery investments and technology development.
            </p>
            <a href="#scheme-list" className="hero-scheme-btn">
              Explore Schemes →
            </a>
          </div>
        </section>

        <section className="schemes-intro" id="scheme-list">
          <span className="section-label">FINANCIAL SUPPORT</span>
          <h2>Explore Available Schemes</h2>
          <p>
            Find government assistance programmes that may support
            your manufacturing and automation requirements.
          </p>
        </section>

        <section className="scheme-category">
          <div className="category-heading">
            <span>01 / CENTRAL GOVERNMENT</span>
            <h2>Central Government Schemes</h2>
          </div>

          <div className="schemes-grid">
            {centralSchemes.map(scheme => (
              <SchemeCard key={scheme.name} scheme={scheme} />
            ))}
          </div>
        </section>

        <section className="scheme-category">
          <div className="category-heading">
            <span>02 / TAMIL NADU GOVERNMENT</span>
            <h2>Tamil Nadu Government Schemes</h2>
          </div>

          <div className="schemes-grid">
            {tamilNaduSchemes.map(scheme => (
              <SchemeCard key={scheme.name} scheme={scheme} />
            ))}
          </div>
        </section>

        <section className="dic-section">
          <div className="dic-section-heading">
            <span>LOCAL INDUSTRIAL GUIDANCE • COIMBATORE</span>
            <h2>Need Assistance with Government Schemes?</h2>
            <p>
              Contact the District Resource Person or District
              Industries Centre for scheme-related guidance.
            </p>
          </div>

          <div className="dic-grid">
            <div className="dic-card">
              <span className="dic-card-label">SCHEME RESOURCE PERSON</span>
              <h3>PRABHU</h3>
              <p>District Resource Person</p>
              <p><strong>Phone:</strong> +91 81100 12816</p>
              <a href="tel:+918110012816">
                Call the Resource Person →
              </a>
            </div>

            <div className="dic-card">
              <span className="dic-card-label">DISTRICT INDUSTRIES CENTRE</span>
              <h3>DIC, Coimbatore</h3>
              <p>
                No. 2, Raja Street, behind Clock Tower (Manikoondu),
                Town Hall, Coimbatore, Tamil Nadu – 641001
              </p>
              <p><strong>Hours:</strong> Monday – Friday, 10:00 AM – 5:45 PM</p>
              <p><strong>Phone:</strong> +91 89255 33934 / 0422-2391678</p>
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:cbedic@gmail.com">cbedic@gmail.com</a>
              </p>
            </div>
          </div>
        </section>

      </main>
    </>
  )
}

export default Schemes
