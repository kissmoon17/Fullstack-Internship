import { Link } from 'react-router-dom';
import { products } from '../data/products.js';

export default function Products() {
  return <section className="listing-page"><div className="section-heading listing-heading"><div><p className="eyebrow">Browse at your own pace</p><h1>The collection<span className="heading-period">.</span></h1></div><p className="listing-intro">A few well-made things for home, work, and wherever the day takes you.</p></div><div className="product-grid">{products.map((product, index) => <Link to={`/products/${product.id}`} className="product-card" key={product.id}><div className="product-art"><img className="product-photo" src={product.image} alt={product.name} loading="lazy" /><span className="product-number">0{index + 1}</span></div><div className="product-meta"><div><h2>{product.name}</h2><p>{product.category}</p></div><span>${product.price}</span></div></Link>)}</div></section>;
}
