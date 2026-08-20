import { ArrowUpRight, TrendingDown, Wallet } from 'lucide-react'

function SavingsPreview() {
  return (
    <section className="gs-savings-preview">
      <div className="gs-container">
        <div className="gs-savings-card">
          <div className="gs-savings-content">
            <div className="gs-savings-eyebrow">
              <Wallet size={16} strokeWidth={1.8} />
              Your energy, your savings
            </div>

            <h2>
              Make your electricity bill
              <br />
              <span>work for you.</span>
            </h2>

            <p>
              A well-designed solar system can turn a large part
              of your monthly electricity expense into long-term
              energy savings.
            </p>

            <a
              href="#calculator"
              className="gs-savings-link"
            >
              Estimate your savings
              <ArrowUpRight size={17} strokeWidth={1.8} />
            </a>
          </div>

          <div className="gs-savings-visual">
            <div className="gs-savings-chart">
              <div className="gs-savings-chart-header">
                <div>
                  <span>Estimated annual savings</span>
                  <strong>₹1,24,800</strong>
                </div>

                <div className="gs-savings-growth">
                  <TrendingDown
                    size={16}
                    strokeWidth={1.8}
                  />
                  <span>78%</span>
                </div>
              </div>

              <div className="gs-chart-area">
                <div className="gs-chart-line">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="gs-chart-labels">
                  <span>Jan</span>
                  <span>Mar</span>
                  <span>May</span>
                  <span>Jul</span>
                  <span>Sep</span>
                  <span>Nov</span>
                </div>
              </div>

              <div className="gs-savings-comparison">
                <div>
                  <span>Without solar</span>
                  <strong>₹1.58L / year</strong>
                </div>

                <div>
                  <span>With Green Solar</span>
                  <strong>₹33.2K / year</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="gs-savings-note">
          Indicative illustration only. Actual savings depend on
          electricity tariff, consumption, system size, location,
          generation and applicable policies.
        </p>
      </div>
    </section>
  )
}

export default SavingsPreview