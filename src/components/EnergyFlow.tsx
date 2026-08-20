import {
  Sun,
  PanelsTopLeft,
  Zap,
  House,
  Globe2,
  ArrowRight,
} from 'lucide-react'

function EnergyFlow() {
  return (
    <section className="gs-energy-section">
      <div className="gs-container">

        <div className="gs-section-header gs-energy-header">
          <span className="gs-section-eyebrow">
            How solar works
          </span>

          <h2 className="gs-section-title">
            Energy that moves
            <span> intelligently.</span>
          </h2>

          <p>
            From sunlight to usable power, every step is designed
            to work smarter and waste less.
          </p>
        </div>

        <div className="gs-energy-flow">

          <div className="gs-energy-grid" />

          <div className="gs-energy-particle gs-particle-one" />
          <div className="gs-energy-particle gs-particle-two" />
          <div className="gs-energy-particle gs-particle-three" />

          <div className="gs-energy-nodes">

            <div className="gs-energy-node">
              <div className="gs-energy-node-icon gs-sun-node">
                <Sun size={30} strokeWidth={1.6} />
              </div>

              <strong>Sunlight</strong>
              <span>Clean energy source</span>
            </div>

            <div className="gs-energy-arrow">
              <ArrowRight size={22} />
            </div>

            <div className="gs-energy-node">
              <div className="gs-energy-node-icon">
                <PanelsTopLeft size={30} strokeWidth={1.6} />
              </div>

              <strong>Solar Panels</strong>
              <span>Capture sunlight</span>
            </div>

            <div className="gs-energy-arrow">
              <ArrowRight size={22} />
            </div>

            <div className="gs-energy-node">
              <div className="gs-energy-node-icon">
                <Zap size={30} strokeWidth={1.6} />
              </div>

              <strong>Inverter</strong>
              <span>Convert energy</span>
            </div>

            <div className="gs-energy-arrow">
              <ArrowRight size={22} />
            </div>

            <div className="gs-energy-node">
              <div className="gs-energy-node-icon">
                <House size={30} strokeWidth={1.6} />
              </div>

              <strong>Your Home</strong>
              <span>Power your life</span>
            </div>

            <div className="gs-energy-arrow">
              <ArrowRight size={22} />
            </div>

            <div className="gs-energy-node">
              <div className="gs-energy-node-icon">
                <Globe2 size={30} strokeWidth={1.6} />
              </div>

              <strong>The Grid</strong>
              <span>Share excess energy</span>
            </div>

          </div>

          <div className="gs-energy-bottom">
            <span className="gs-energy-live-dot" />
            Energy flow active
          </div>

        </div>

      </div>
    </section>
  )
}

export default EnergyFlow