import { Link } from 'react-router-dom';

export default function About() {
  return <section className="panel about-panel"><p className="eyebrow">A bit about us</p><h1>Made for the<br /><em>everyday.</em></h1><p className="lead">Route & Root is a small pretend shop built for a routing lesson. It celebrates practical objects, honest materials, and the little rituals that make a day feel like your own.</p><div className="about-details"><div><span className="detail-number">01</span><h2>Choose with care</h2><p>We keep the collection small and make each item earn its place.</p></div><div><span className="detail-number">02</span><h2>Keep it useful</h2><p>Simple shapes and durable materials are made for everyday use.</p></div></div><Link className="button button-dark" to="/products">Browse the collection <span aria-hidden="true">→</span></Link></section>;
}
