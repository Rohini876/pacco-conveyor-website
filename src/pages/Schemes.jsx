import { Link } from 'react-router-dom'
import Header from '../components/Header'
import './Schemes.css'

const schemesList = [
  {
    code: 'CENTRAL GOVT',
    name: 'PMEGP (Prime Minister’s Employment Generation Programme)',
    benefit: '15% to 35% Capital Subsidy',
    limit: 'Project Cost up to ₹50 Lakhs (Manufacturing)',
    desc: 'Financial subsidy for setting up new manufacturing and packaging units, covering belt, roller, and assembly conveyor machinery.',
    eligibility: 'New micro enterprises & individual entrepreneurs above 18 years'
  },
  {
    code: 'CENTRAL GOVT',
    name: 'CGTMSE (Credit Guarantee Fund Trust for MSEs)',
    benefit: 'Collateral-Free Machinery Loan',
    limit: 'Credit Guarantee up to ₹5 Crore',
    desc: 'Enables existing and new manufacturing MSMEs to avail bank loans for conveyor automation and robotics without third-party collateral.',
    eligibility: 'Registered Udyam Micro & Small Manufacturing Enterprises'
  },
  {
    code: 'TAMIL NADU GOVT',
    name: 'NEEDS (New Entrepreneur-cum-Enterprise Development Scheme)',
    benefit: '25% Capital Subsidy + 3% Interest Subvention',
    limit: 'Subsidy up to ₹75 Lakhs',
    desc: 'Supports educated first-generation entrepreneurs in Tamil Nadu establishing modern automated manufacturing facilities.',
    eligibility: 'First-generation entrepreneurs in Tamil Nadu with degree/diploma/ITI'
  },
  {
    code: 'TAMIL NADU GOVT',
    name: 'TN MSME Capital Subsidy & Technology Upgradation',
    benefit: '25% Subsidy on Plant & Machinery',
    limit: 'As per TN MSME Policy Norms',
    desc: 'Capital investment subsidy for micro and small manufacturing enterprises upgrading to automated material handling systems.',
    eligibility: 'Manufacturing MSMEs located across Tamil Nadu'
  },
  {
    code: 'CENTRAL GOVT',
    name: 'PMMY – Mudra Loan (Tarun / Tarun Plus)',
    benefit: 'Quick Term Loan for Equipment',
    limit: 'Loans up to ₹20 Lakhs',
    desc: 'Ideal for small workshops, food processing, and warehouse units purchasing gravity, flexible, or loading conveyors.',
    eligibility: 'Small manufacturing, trading, and packaging businesses'
  },
  {
    code: 'CENTRAL GOVT',
    name: 'MSME Sustainable (ZED) Certification Scheme',
    benefit: 'Up to 80% Subsidy on Certification & Tech Support',
    limit: 'Financial & Consulting Assistance',
    desc: 'Encourages MSMEs to adopt Zero Defect Zero Effect manufacturing through precision conveyors and quality checkweigher systems.',
    eligibility: 'Udyam-registered MSME manufacturing units'
  }
]

function Schemes() {
  return (
    <>
      <Header />

      <main className="msme-page">
        <section
          className="msme-banner"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(22, 22, 22, 0.9) 0%, rgba(22, 22, 22, 0.72) 100%), url('/images/assemblyline.jpg')`
          }}
        >
          <div className="msme-banner-inner">
            <div className="msme-breadcrumb">
              <Link to="/">Home</Link> / <span>MSME Schemes</span>
            </div>
            <h1>MSME Manufacturing &amp; Machinery Schemes</h1>
            <p>
              Upgrade your factory with PACCO conveyor &amp; robotic automation systems using
              Central and Tamil Nadu Government MSME subsidies and collateral-free loans.
            </p>
          </div>
        </section>

        <section className="msme-section">
          <div className="msme-heading">
            <span className="eyebrow">GOVERNMENT SUPPORT FOR MANUFACTURERS</span>
            <h2>Eligible Schemes for Conveyor &amp; Automation Buyers</h2>
            <p>
              We provide official machinery quotations, technical specifications, and proforma
              invoices required for your MSME bank loan and subsidy applications.
            </p>
          </div>

          <div className="msme-grid">
            {schemesList.map((scheme) => (
              <div className="msme-card" key={scheme.name}>
                <span className="scheme-tag">{scheme.code}</span>
                <h3>{scheme.name}</h3>
                <div className="scheme-highlights">
                  <div><strong>Key Benefit:</strong> {scheme.benefit}</div>
                  <div><strong>Max Limit:</strong> {scheme.limit}</div>
                </div>
                <p className="scheme-desc">{scheme.desc}</p>
                <p className="scheme-elig"><strong>Eligibility:</strong> {scheme.eligibility}</p>
                <Link to="/contact" className="scheme-quote-link">
                  Get Quotation for Scheme Filing →
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="msme-cta-box">
          <div>
            <h2>Need a Proforma Invoice for Your MSME Bank Loan?</h2>
            <p>
              Our Coimbatore &amp; Chennai teams provide complete technical quotations for PMEGP,
              NEEDS, CGTMSE, and Mudra machinery loans.
            </p>
          </div>
          <Link to="/contact" className="msme-cta-btn">Request Official Quote →</Link>
        </section>
      </main>
    </>
  )
}

export default Schemes
