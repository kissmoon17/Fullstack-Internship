import { Link } from 'react-router-dom';

export default function Contact() {
  return <section className="panel contact-panel"><p className="eyebrow">Say hello</p><h1>We'd love<br />to <em>hear from you.</em></h1><p className="lead">Questions about an item, a project, or just want to say hi? This demo contact page keeps it simple.</p><a className="contact-email" href="mailto:hello@routeandroot.example">hello@routeandroot.example <span aria-hidden="true">↗</span></a><div className="contact-bottom"><span>Usually replying within two working days.</span><Link className="text-link" to="/">Back to the beginning <span aria-hidden="true">↗</span></Link></div></section>;
}
