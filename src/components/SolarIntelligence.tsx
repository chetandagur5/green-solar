import {
  Activity,
  BatteryCharging,
  CircleDollarSign,
  Leaf,
  Sun,
  Zap,
} from 'lucide-react'

function SolarIntelligence() {
  return (
    <section className="gs-intelligence-section">
      <div className="gs-container">

        <div className="gs-section-header gs-intelligence-header">
          <span className="gs-section-eyebrow">
            Solar intelligence
          </span>

          <h2 className="gs-section-title">
            Your energy.
            <span> Under control.</span>
          </h2>

          <p>
            See how your solar system is performing, saving and
            powering your home in real time.
          </p>
        </div>

        <div className="gs-intelligence-dashboard">

          <div className="gs-intelligence-top">
            <div>
              <span className="gs-intelligence-label">
                System status
              </span>

              <div className="gs-intelligence-status">
                <span className="gs-status-dot" />
                Producing energy
              </div>
            </div>

            <div className="gs-intelligence-live">
              <Activity size={15} />
              LIVE
            </div>
          </div>

          <div className="gs-intelligence-main">

            <div className="gs-intelligence-energy">

              <div className="gs-energy-orbit">
                <div className="gs-orbit-ring gs-orbit-ring-one" />
                <div className="gs-orbit-ring gs-orbit-ring-two" />

                <div className="gs-energy-core">
                  <Sun size={30} strokeWidth={1.5} />

                  <strong>4.82</strong>

                  <span>kW</span>
                </div>
              </div>

              <div className="gs-energy-caption">
                Solar production
              </div>

            </div>

            <div className="gs-intelligence-metrics">

              <div className="gs-intelligence-metric">
                <div className="gs-metric-icon">
                  <Zap size={19} strokeWidth={1.7} />
                </div>

                <div>
                  <span>Energy generated</span>
                  <strong>18.4 kWh</strong>
                </div>
              </div>

              <div className="gs-intelligence-metric">
                <div className="gs-metric-icon">
                  <CircleDollarSign
                    size={19}
                    strokeWidth={1.7}
                  />
                </div>

                <div>
                  <span>Estimated savings</span>
                  <strong>₹1,240</strong>
                </div>
              </div>

              <div className="gs-intelligence-metric">
                <div className="gs-metric-icon">
                  <Leaf size={19} strokeWidth={1.7} />
                </div>

                <div>
                  <span>CO₂ avoided</span>
                  <strong>8.7 kg</strong>
                </div>
              </div>

              <div className="gs-intelligence-metric">
                <div className="gs-metric-icon">
                  <BatteryCharging
                    size={19}
                    strokeWidth={1.7}
                  />
                </div>

                <div>
                  <span>System efficiency</span>
                  <strong>96.8%</strong>
                </div>
              </div>

            </div>
          </div>

          <div className="gs-intelligence-chart">

            <div className="gs-chart-header">
              <span>Today's production</span>
              <strong>24.6 kWh</strong>
            </div>

            <div className="gs-chart">
              <div className="gs-chart-line gs-chart-line-one" />
              <div className="gs-chart-line gs-chart-line-two" />
              <div className="gs-chart-line gs-chart-line-three" />

              <div className="gs-chart-path">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="gs-chart-labels">
              <span>6 AM</span>
              <span>9 AM</span>
              <span>12 PM</span>
              <span>3 PM</span>
              <span>6 PM</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default SolarIntelligence