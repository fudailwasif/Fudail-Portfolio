import { services } from '../data/profile';

export default function Services() {
  return <section id="services" className="services-section light-section section-shell" aria-labelledby="services-title">
    <div className="section-heading"><p className="eyebrow mono">05 / What I can build</p><h2 id="services-title" data-split>From concept.<br />To working product.</h2></div>
    <div className="service-list">{services.map((service, index) => <article className="service-row" key={service.title} data-reveal>
      <span className="mono">{String(index + 1).padStart(2, '0')}</span><h3>{service.title}</h3><p>{service.description}</p>
    </article>)}</div>
  </section>;
}
