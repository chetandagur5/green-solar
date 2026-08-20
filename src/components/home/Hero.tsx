import { ArrowRight, Sun } from 'lucide-react'

function Hero() {
  return (
    <section className="gs-hero">
      <div className="gs-container gs-hero-inner">
        <div className="gs-hero-content">
          <div className="gs-hero-eyebrow">
            <Sun size={16} strokeWidth={1.8} />
            <span>Clean energy. Smarter future.</span>
          </div>

          <h1 className="gs-hero-title">
            Power your world
            <br />
            with <span>solar energy.</span>
          </h1>

          <p className="gs-hero-description">
            Premium solar solutions designed for modern homes
            and businesses — helping you generate clean energy,
            reduce electricity costs, and build a more sustainable
            future.
          </p>

          <div className="gs-hero-actions">
            <a
              href="#calculator"
              className="gs-hero-primary"
            >
              Calculate your solar
              <ArrowRight size={18} strokeWidth={1.8} />
            </a>

            <a
              href="#solutions"
              className="gs-hero-secondary"
            >
              Explore solutions
            </a>
          </div>

          <div className="gs-hero-trust">
            <div className="gs-hero-trust-item">
              <strong>25+</strong>
              <span>Years of solar expertise</span>
            </div>

            <div className="gs-hero-trust-divider" />

            <div className="gs-hero-trust-item">
              <strong>10,000+</strong>
              <span>Homes powered</span>
            </div>

            <div className="gs-hero-trust-divider" />

            <div className="gs-hero-trust-item">
              <strong>100%</strong>
              <span>Clean energy focus</span>
            </div>
          </div>
        </div>

        <div className="gs-hero-visual">
          <div className="gs-hero-sun" />

          <div className="gs-hero-panel">
            <div className="gs-hero-panel-grid">
              {Array.from({ length: 24 }).map((_, index) => (
                <span key={index} />
              ))}
            </div>
          </div>

          <div className="gs-hero-floating-card gs-hero-energy-card">
            <span className="gs-floating-label">
              Energy generated
            </span>

            <strong>8.42 kWh</strong>

            <span className="gs-floating-positive">
              +18.4% today
            </span>
          </div>

          <div className="gs-hero-floating-card gs-hero-savings-card">
            <span className="gs-floating-label">
              Estimated savings
            </span>

            <strong>₹1.24L</strong>

            <span className="gs-floating-muted">
              per year
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero