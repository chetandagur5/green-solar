import {
  ArrowRight,
  CheckCircle2,
  Leaf,
  PiggyBank,
  SunMedium,
} from 'lucide-react'

interface CalculatorResultsProps {
  capacity: number
  monthlyBill: number
  roofArea: number
  location: string
  onRestart?: () => void
}

function CalculatorResults({
  capacity,
  monthlyBill,
  roofArea,
  location,
  onRestart,
}: CalculatorResultsProps) {
  const estimatedGeneration = Math.round(
    capacity * 4.2 * 30,
  )

  const estimatedMonthlySavings = Math.round(
    monthlyBill * 0.78,
  )

  const estimatedAnnualSavings =
    estimatedMonthlySavings * 12

  const estimatedPanels = Math.ceil(capacity * 2)

  const estimatedPayback = Math.max(
    3,
    Math.round(
      (capacity * 65000) /
        Math.max(estimatedAnnualSavings, 1),
    ),
  )

  return (
    <div className="gs-calculator-results">
      <div className="gs-results-success">
        <div className="gs-results-success-icon">
          <CheckCircle2 size={25} strokeWidth={1.8} />
        </div>

        <div>
          <span className="gs-section-eyebrow">
            Your solar estimate
          </span>

          <h2>
            A smarter energy setup
            <br />
            starts at <span>{capacity} kW.</span>
          </h2>

          <p>
            Based on the information you provided, here is an
            indicative starting point for your solar system.
          </p>
        </div>
      </div>

      <div className="gs-results-grid">
        <div className="gs-result-stat-card">
          <div className="gs-result-stat-icon">
            <SunMedium size={21} strokeWidth={1.7} />
          </div>

          <span>System size</span>
          <strong>{capacity} kW</strong>
          <small>Recommended starting capacity</small>
        </div>

        <div className="gs-result-stat-card">
          <div className="gs-result-stat-icon">
            <PiggyBank size={21} strokeWidth={1.7} />
          </div>

          <span>Annual savings</span>

          <strong>
            ₹{estimatedAnnualSavings.toLocaleString('en-IN')}
          </strong>

          <small>Indicative yearly savings</small>
        </div>

        <div className="gs-result-stat-card">
          <div className="gs-result-stat-icon">
            <Leaf size={21} strokeWidth={1.7} />
          </div>

          <span>Monthly generation</span>

          <strong>
            {estimatedGeneration.toLocaleString('en-IN')} kWh
          </strong>

          <small>Estimated average generation</small>
        </div>
      </div>

      <div className="gs-results-details">
        <div>
          <span>Estimated panels</span>
          <strong>{estimatedPanels}</strong>
        </div>

        <div>
          <span>Roof area provided</span>
          <strong>
            {roofArea.toLocaleString('en-IN')} sq ft
          </strong>
        </div>

        <div>
          <span>Location</span>
          <strong>{location || 'Not specified'}</strong>
        </div>

        <div>
          <span>Indicative payback</span>
          <strong>{estimatedPayback} years</strong>
        </div>
      </div>

      <div className="gs-results-actions">
        <a
          href="#solar-report"
          className="gs-results-primary"
        >
          Create detailed solar report
          <ArrowRight size={18} strokeWidth={1.8} />
        </a>

        {onRestart && (
          <button
            type="button"
            className="gs-results-secondary"
            onClick={onRestart}
          >
            Start again
          </button>
        )}
      </div>

      <p className="gs-results-disclaimer">
        This is an indicative estimate, not a final quotation.
        Actual generation, savings, system capacity, installation
        cost and payback depend on site conditions, electricity
        tariff, equipment, local regulations and professional
        assessment.
      </p>
    </div>
  )
}

export default CalculatorResults