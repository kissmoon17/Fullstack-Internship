import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products.js';

export default function ProductDetails() {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return <section className="panel"><p className="eyebrow">Product not found</p><h1>We couldn't find that one.</h1><p>Try choosing an item from the collection.</p><Link className="button button-dark" to="/products">Back to products</Link></section>;
  }

  return <section className="detail-layout"><div className="detail-art product-art"><img className="product-photo" src={product.image} alt={product.name} /><span className="detail-stamp">ROUTE<br />& ROOT</span></div><div className="detail-copy"><Link className="back-link" to="/products">← All products</Link><p className="eyebrow">{product.category} · Item {product.id}</p><h1>{product.name}<span className="heading-period">.</span></h1><p className="detail-price">${product.price}.00</p><p className="lead">{product.description}</p><div className="detail-rule" /><p className="detail-note">Designed for daily use, thoughtfully chosen for a longer life.</p><Link className="button button-dark" to="/contact">Ask us about it <span aria-hidden="true">→</span></Link></div></section>;
}
