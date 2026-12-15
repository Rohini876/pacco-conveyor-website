import { Link } from 'react-router-dom'
import Header from '../components/Header'
import { productsData } from '../data/productsData'
import './Products.css'

function Products() {
  return (
    <>
      <Header />

      <main className="products-page">
        <section className="products-hero">
          <span className="eyebrow">CONVEYOR AUTOMATION • A UNIT OF PACCO</span>
          <h1>Our Products</h1>
          <p>
            Explore our complete range of 12 industrial conveyor systems engineered
            in Coimbatore for manufacturing plants, warehouses, and dealer networks.
          </p>
        </section>

        <section className="products-catalog">
          <div className="catalog-grid">
            {productsData.map((product) => (
              <Link
                to={`/products/${product.slug}`}
                className="catalog-card"
                key={product.slug}
              >
                <div className="catalog-img">
                  <img src={product.image} alt={product.name} />
                  <span className="catalog-num">{product.id}</span>
                </div>

                <div className="catalog-body">
                  <h2>{product.name}</h2>
                  <p>{product.shortDesc}</p>
                  <span className="catalog-link">View Specifications →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="products-cta">
          <div>
            <h2>Need a Custom Conveyor Layout?</h2>
            <p>Our engineering team designs custom conveyors tailored to your load and floor space.</p>
          </div>
          <Link to="/contact" className="cta-quote-btn">Get a Quote →</Link>
        </section>
      </main>
    </>
  )
}

export default Products