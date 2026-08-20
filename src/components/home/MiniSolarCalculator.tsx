import { useMemo, useState } from 'react'
import { ArrowRight, Zap } from 'lucide-react'

function MiniSolarCalculator() {
  const [monthlyBill, setMonthlyBill] = useState(5000)

  const result = useMemo(() => {
    const monthlyGenerationNeed = monthlyBill / 8
    const recommendedCapacity = Math.max(
      1,
      Math.min(20, monthlyGenerationNeed / 120)
    )

    const annualSavings = monthlyBill * 12 * 0.78
    const panels = Math.ceil(recommendedCapacity * 2)

    return {
      capacity: recommendedCapacity.toFixed(1),
      panels,
      savings: Math.round(annualSavings),
    }
  }, [monthlyBill])

  return (
    <section className="gs-mini-calculator" id="calculator">
      <div className="gs-container">
        <div className="gs-mini-calculator-card">
          <div className="gs-mini-calculator-content">
            <div className="gs-mini-calculator-eyebrow">
              <Zap size={16} strokeWidth={1.8} />
              Quick solar estimate
            </div>

            <h2>
              See how much solar
              <br />
              your home could use.
            </h2>

            <p>
              Enter your average monthly electricity bill and get
              an instant starting estimate for your solar system.
            </p>

            <label
              htmlFor="monthly-electricity-bill"
              className="gs-calculator-label"
            >
              Average monthly electricity bill
            </label>

            <div className="gs-calculator-input-wrap">
              <span>₹</span>

              <input
                id="monthly-electricity-bill"
                type="number"
                min="500"
                max="100000"
                step="500"
                value={monthlyBill}
                onChange={(event) =>
                  setMonthlyBill(
                    Math.max(500, Number(event.target.value) || 500)
                  )
                }
              />
            </div>

            <input
              className="gs-calculator-range"
              type="range"
              min="500"
              max="50000"
              step="500"
              value={monthlyBill}
              onChange={(event) =>
                setMonthlyBill(Number(event.target.value))
              }
              aria-label="Monthly electricity bill"
            />

            <div className="gs-calculator-range-labels">
              <span>₹500</span>
              <span>₹50,000+</span>
            </div>
          </div>

          <div className="gs-mini-calculator-result">
            <div className="gs-result-top">
              <span>Recommended starting system</span>
              <span className="gs-result-live">Live estimate</span>
            </div>

            <div className="gs-result-main">
              <strong>{result.capacity} kW</strong>
              <span>solar capacity</span>
            </div>

            <div className="gs-result-grid">
              <div>
                <span>Estimated panels</span>
                <strong>{result.panels}</strong>
              </div>

              <div>
                <span>Potential yearly savings</span>
                <strong>
                  ₹{result.savings.toLocaleString('en-IN')}
                </strong>
              </div>
            </div>

            <a
              href="#solar-calculator"
              className="gs-result-link"
            >
              Get a detailed solar plan
              <ArrowRight size={17} strokeWidth={1.8} />
            </a>

            <p className="gs-result-note">
              Estimates are indicative. Final system sizing
              depends on location, roof conditions, usage and
              installation requirements.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MiniSolarCalculator