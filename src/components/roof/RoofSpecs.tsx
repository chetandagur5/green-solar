import {
  Compass,
  Gauge,
  Ruler,
  SunMedium,
} from 'lucide-react'

interface RoofSpecsProps {
  width?: number
  length?: number
  panelCount?: number
  roofArea?: number
}

function RoofSpecs({
  width = 30,
  length = 40,
  panelCount = 12,
  roofArea,
}: RoofSpecsProps) {
  const calculatedArea = width * length
  const usableArea = roofArea ?? calculatedArea
  const capacity = Number(
    (panelCount * 0.45).toFixed(1),
  )

  const estimatedGeneration = Math.round(
    capacity * 4.2 * 30,
  )

  const specs = [
    {
      icon: Ruler,
      label: 'Roof size',
      value: `${width} × ${length} ft`,
    },
    {
      icon: Gauge,
      label: 'Available area',
      value: `${usableArea.toLocaleString(
        'en-IN',
      )} sq ft`,
    },
    {
      icon: SunMedium,
      label: 'Solar capacity',
      value: `${capacity} kW`,
    },
    {
      icon: Compass,
      label: 'Panels',
      value: `${panelCount}`,
    },
  ]

  return (
    <div className="gs-roof-specs">
      <div className="gs-roof-specs-header">
        <div>
          <span className="gs-section-eyebrow">
            System overview
          </span>

          <h3>Roof & solar specifications</h3>

          <p>
            A quick snapshot of the current planning
            assumptions.
          </p>
        </div>

        <div className="gs-roof-specs-capacity">
          <span>Estimated output</span>

          <strong>
            {estimatedGeneration.toLocaleString(
              'en-IN',
            )}{' '}
            kWh/mo
          </strong>
        </div>
      </div>

      <div className="gs-roof-specs-grid">
        {specs.map((spec) => {
          const Icon = spec.icon

          return (
            <div
              key={spec.label}
              className="gs-roof-spec-card"
            >
              <div className="gs-roof-spec-icon">
                <Icon
                  size={19}
                  strokeWidth={1.7}
                />
              </div>

              <span>{spec.label}</span>

              <strong>{spec.value}</strong>
            </div>
          )
        })}
      </div>

      <div className="gs-roof-specs-note">
        <SunMedium
          size={17}
          strokeWidth={1.7}
        />

        <p>
          These values are planning estimates only. Final panel
          quantity, orientation, spacing and system capacity
          should be confirmed during a professional site survey.
        </p>
      </div>
    </div>
  )
}

export default RoofSpecs