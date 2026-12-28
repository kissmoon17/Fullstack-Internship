import { Link } from 'react-router-dom';

export default function NotFound() {
  return <section className="panel not-found"><p className="eyebrow">404 · Wrong turn</p><h1>This page took<br /><em>a different route.</em></h1><p>Let's get you back to somewhere familiar.</p><Link className="button button-dark" to="/">Return home <span aria-hidden="true">→</span></Link></section>;
}
