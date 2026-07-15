import { Link } from 'react-router-dom';
import { ArrowRight, Code2, PenTool, Palette, Rocket, Globe2, Wrench } from 'lucide-react';
import Reveal from '../components/Reveal';
import { services, serviceProcess } from '../data/content';

const icons = {
  code: Code2,
  pen: PenTool,
  palette: Palette,
  rocket: Rocket,
  globe: Globe2,
  wrench: Wrench,
};

export default function Services() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <Reveal>
            <span className="section__eyebrow">What We Build</span>
            <h1 className="page-hero__title">
              Game Creation <span className="text-accent">Services</span>
            </h1>
            <p className="page-hero__desc">
              From first prototype to store launch — we help indie teams and brands ship polished
              mobile and web games.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section__header">
              <span className="section__eyebrow">Capabilities</span>
              <h2 className="section__title">
                Everything for a <span className="text-accent">Ship-Ready</span> Game
              </h2>
            </div>
          </Reveal>

          <div className="services-grid">
            {services.map((s, i) => {
              const Icon = icons[s.icon];
              return (
                <Reveal key={s.id} delay={i * 0.06}>
                  <Link
                    to="/contact"
                    state={{ service: s.title }}
                    className="service-card interactive"
                  >
                    <div className="service-card__icon">
                      {Icon ? <Icon size={22} /> : null}
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                    <span className="service-card__cta">
                      Get started <ArrowRight size={14} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--glass">
        <div className="container">
          <Reveal>
            <div className="section__header">
              <span className="section__eyebrow">How It Works</span>
              <h2 className="section__title">
                A Clear <span className="text-accent">Process</span>
              </h2>
            </div>
          </Reveal>

          <div className="services-process">
            {serviceProcess.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.08}>
                <div className="services-process__step">
                  <span className="services-process__num">{p.step}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="cta-block">
              <span className="cta-block__label">Start a project</span>
              <h2>Have a game idea?</h2>
              <p>Tell us what you want to build — we will reply with next steps.</p>
              <Link to="/contact" className="btn btn--primary btn--lg interactive">
                <span className="btn__bg" />
                <span className="btn__text">
                  Contact Us <ArrowRight size={18} />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
