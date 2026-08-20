import {
  ArrowUpRight,
  Leaf,
  Sun,
  Zap,
} from 'lucide-react'

function ImpactSection() {
  return (
    <section className="gs-impact-section">
      <div className="gs-container">

        <div className="gs-impact-header">
          <div>
            <span className="gs-section-eyebrow">
              The solar impact
            </span>

            <h2 className="gs-section-title">
              More than power.
              <span> A better future.</span>
            </h2>
          </div>

          <p>
            Every solar installation creates a measurable difference —
            for your energy bills, your home and the planet.
          </p>
        </div>

        <div className="gs-impact-grid">

          <div className="gs-impact-card gs-impact-card-large">
            <div className="gs-impact-card-top">
              <div className="gs-impact-icon">
                <Sun size={22} strokeWidth={1.7} />
              </div>

              <span>Clean energy</span>
            </div>

            <div className="gs-impact-number">
              <strong>100%</strong>
              <span>renewable potential</span>
            </div>

            <div className="gs-impact-orbit">
              <div className="gs-impact-orbit-ring" />
              <div className="gs-impact-orbit-core">
                <Sun size={28} strokeWidth={1.5} />
              </div>
            </div>
          </div>

          <div className="gs-impact-card">
            <div className="gs-impact-icon">
              <Zap size={22} strokeWidth={1.7} />
            </div>

            <span className="gs-impact-card-label">
              Energy independence
            </span>

            <strong className="gs-impact-value">
              Smarter
            </strong>

            <p>
              Generate more of the electricity you use,
              right where you live.
            </p>

            <div className="gs-impact-line">
              <span />
            </div>
          </div>

          <div className="gs-impact-card">
            <div className="gs-impact-icon">
              <Leaf size={22} strokeWidth={1.7} />
            </div>

            <span className="gs-impact-card-label">
              Environmental impact
            </span>

            <strong className="gs-impact-value">
              Cleaner
            </strong>

            <p>
              Reduce dependence on fossil fuels and
              lower your carbon footprint.
            </p>

            <div className="gs-impact-line">
              <span />
            </div>
          </div>

          <div className="gs-impact-card gs-impact-card-wide">
            <div>
              <span className="gs-impact-card-label">
                Built for the long term
              </span>

              <h3>
                Solar that keeps
                <span> giving back.</span>
              </h3>
            </div>

            <a
              href="#calculator"
              className="gs-impact-link"
            >
              Explore your potential
              <ArrowUpRight
                size={18}
                strokeWidth={1.7}
              />
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ImpactSection