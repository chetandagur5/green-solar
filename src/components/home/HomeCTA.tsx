import { ArrowRight, Sun } from 'lucide-react'

function HomeCTA() {
  return (
    <section className="gs-home-cta" id="contact">
      <div className="gs-container">
        <div className="gs-home-cta-card">
          <div className="gs-home-cta-icon">
            <Sun size={26} strokeWidth={1.7} />
          </div>

          <div className="gs-home-cta-content">
            <span className="gs-section-eyebrow">
              Ready to switch?
            </span>

            <h2>
              Your roof could be
              <br />
              <span>your next power source.</span>
            </h2>

            <p>
              Get a personalized starting estimate for your solar
              system and discover what cleaner, smarter energy
              could look like for your property.
            </p>
          </div>

          <div className="gs-home-cta-actions">
            <a
              href="#calculator"
              className="gs-home-cta-primary"
            >
              Start your solar estimate
              <ArrowRight size={18} strokeWidth={1.8} />
            </a>

            <a
              href="#contact"
              className="gs-home-cta-secondary"
            >
              Talk to our team
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeCTA