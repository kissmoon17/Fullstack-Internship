import { Link } from 'react-router-dom';
import { products } from '../data/products.js';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> A little shop for slower days</p>
          <h1>Good things,<br /><em>found along</em><br />the way.</h1>
          <p className="hero-description">Thoughtful everyday objects, made to be used, kept, and loved for a long time.</p>
          <div className="hero-actions"><Link className="button button-dark" to="/products">Explore the shop <span aria-hidden="true">→</span></Link><Link className="text-link" to="/about">Our story <span aria-hidden="true">↗</span></Link></div>
          <div className="hero-note"><span className="note-line" /> Small batches. Useful by nature.</div>
        </div>
        <div className="hero-art" aria-label="Illustration of a vase and leafy stem" role="img">
          <div className="art-sun" /><div className="art-label">OBJECTS<br />WITH A<br />PURPOSE</div>
          <div className="stem stem-one" /><div className="stem stem-two" /><div className="stem stem-three" />
          <div className="leaf leaf-one" /><div className="leaf leaf-two" /><div className="leaf leaf-three" /><div className="leaf leaf-four" />
          <div className="vase-neck" /><div className="vase" /><div className="art-caption"><span>01 / everyday essentials</span><span>made to stay</span></div>
        </div>
      </section>
      <section className="home-products"><div className="section-heading"><div><p className="eyebrow">The small collection</p><h2>Useful, lovely, <em>lasting.</em></h2></div><Link className="text-link" to="/products">View everything <span aria-hidden="true">↗</span></Link></div>
        <div className="product-grid">{products.slice(0, 3).map((product, index) => <Link to={`/products/${product.id}`} className="product-card" key={product.id}><div className={`product-art ${product.color}`}><span className="product-number">0{index + 1}</span><span className="product-shape" /></div><div className="product-meta"><div><h3>{product.name}</h3><p>{product.category}</p></div><span>${product.price}</span></div></Link>)}</div>
      </section>
    </>
  );
}
