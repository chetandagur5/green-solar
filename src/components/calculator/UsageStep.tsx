import { Zap } from 'lucide-react'

interface UsageStepProps {
  monthlyBill: number
  onMonthlyBillChange: (value: number) => void
}

function UsageStep({
  monthlyBill,
  onMonthlyBillChange,
}: UsageStepProps) {
  return (
    <div className="gs-calculator-step-content">
      <div className="gs-calculator-step-icon">
        <Zap size={22} strokeWidth={1.7} />
      </div>

      <span className="gs-section-eyebrow">
        Energy usage
      </span>

      <h2>
        What is your average
        <br />
        monthly electricity bill?
      </h2>

      <p>
        This gives us a starting point for estimating the solar
        capacity your property may need.
      </p>

      <label
        htmlFor="usage-monthly-bill"
        className="gs-calculator-label"
      >
        Monthly electricity bill
      </label>

      <div className="gs-calculator-input-wrap">
        <span>₹</span>

        <input
          id="usage-monthly-bill"
          type="number"
          min="500"
          max="100000"
          step="500"
          value={monthlyBill}
          onChange={(event) =>
            onMonthlyBillChange(
              Math.max(
                500,
                Number(event.target.value) || 500,
              ),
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
        value={Math.min(monthlyBill, 50000)}
        onChange={(event) =>
          onMonthlyBillChange(Number(event.target.value))
        }
        aria-label="Monthly electricity bill"
      />

      <div className="gs-calculator-range-labels">
        <span>₹500</span>
        <span>₹50,000+</span>
      </div>

      <div className="gs-usage-summary">
        <span>Current monthly bill</span>
        <strong>
          ₹{monthlyBill.toLocaleString('en-IN')}
        </strong>
      </div>
    </div>
  )
}

export default UsageStep