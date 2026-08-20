import { SunMedium, Check } from 'lucide-react'

interface SolarStepProps {
  capacity: number
  onCapacityChange: (value: number) => void
}

function SolarStep({
  capacity,
  onCapacityChange,
}: SolarStepProps) {
  const options = [2, 3, 5, 7, 10]

  return (
    <div className="gs-calculator-step-content">
      <div className="gs-calculator-step-icon">
        <SunMedium size={22} strokeWidth={1.7} />
      </div>

      <span className="gs-section-eyebrow">
        Solar system
      </span>

      <h2>
        Choose a starting
        <br />
        solar system size.
      </h2>

      <p>
        Select an approximate system size. Your final capacity
        can be adjusted after a detailed site assessment.
      </p>

      <div className="gs-solar-size-grid">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={
              capacity === option
                ? 'is-selected'
                : ''
            }
            onClick={() => onCapacityChange(option)}
          >
            <strong>{option} kW</strong>

            <span>
              {option <= 3
                ? 'Compact home'
                : option <= 7
                  ? 'Family home'
                  : 'Large property'}
            </span>

            {capacity === option && (
              <Check
                size={17}
                strokeWidth={2}
              />
            )}
          </button>
        ))}
      </div>

      <label
        htmlFor="custom-solar-capacity"
        className="gs-calculator-label"
      >
        Or adjust capacity
      </label>

      <div className="gs-calculator-input-wrap">
        <input
          id="custom-solar-capacity"
          type="number"
          min="1"
          max="50"
          step="0.5"
          value={capacity}
          onChange={(event) =>
            onCapacityChange(
              Math.max(
                1,
                Math.min(
                  50,
                  Number(event.target.value) || 1,
                ),
              ),
            )
          }
        />

        <span>kW</span>
      </div>

      <div className="gs-solar-step-note">
        <SunMedium size={17} strokeWidth={1.7} />

        <p>
          A larger system can generate more energy, but the
          ideal size depends on your consumption, available roof
          area and local conditions.
        </p>
      </div>
    </div>
  )
}

export default SolarStep