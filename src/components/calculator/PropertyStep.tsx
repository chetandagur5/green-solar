import { Building2, Check, Home } from 'lucide-react'

type PropertyType = 'home' | 'business'

interface PropertyStepProps {
  propertyType: PropertyType
  roofArea: number
  onPropertyTypeChange: (value: PropertyType) => void
  onRoofAreaChange: (value: number) => void
}

function PropertyStep({
  propertyType,
  roofArea,
  onPropertyTypeChange,
  onRoofAreaChange,
}: PropertyStepProps) {
  return (
    <div className="gs-calculator-step-content">
      <span className="gs-section-eyebrow">
        Your property
      </span>

      <h2>
        Tell us about
        <br />
        your space.
      </h2>

      <p>
        Choose the type of property and provide an approximate
        usable roof area for a better starting estimate.
      </p>

      <div className="gs-property-options">
        <button
          type="button"
          className={
            propertyType === 'home'
              ? 'is-selected'
              : ''
          }
          onClick={() => onPropertyTypeChange('home')}
        >
          <span className="gs-property-option-icon">
            <Home size={22} strokeWidth={1.7} />
          </span>

          <span className="gs-property-option-content">
            <strong>Home</strong>
            <span>
              Residential rooftop installation
            </span>
          </span>

          {propertyType === 'home' && (
            <Check
              className="gs-property-option-check"
              size={19}
              strokeWidth={2}
            />
          )}
        </button>

        <button
          type="button"
          className={
            propertyType === 'business'
              ? 'is-selected'
              : ''
          }
          onClick={() => onPropertyTypeChange('business')}
        >
          <span className="gs-property-option-icon">
            <Building2 size={22} strokeWidth={1.7} />
          </span>

          <span className="gs-property-option-content">
            <strong>Business</strong>
            <span>
              Commercial or office installation
            </span>
          </span>

          {propertyType === 'business' && (
            <Check
              className="gs-property-option-check"
              size={19}
              strokeWidth={2}
            />
          )}
        </button>
      </div>

      <label
        htmlFor="property-roof-area"
        className="gs-calculator-label"
      >
        Approximate usable roof area
      </label>

      <div className="gs-calculator-input-wrap">
        <input
          id="property-roof-area"
          type="number"
          min="100"
          max="100000"
          step="50"
          value={roofArea}
          onChange={(event) =>
            onRoofAreaChange(
              Math.max(
                100,
                Number(event.target.value) || 100,
              ),
            )
          }
        />

        <span>sq ft</span>
      </div>

      <p className="gs-calculator-helper">
        Don't know the exact area? An approximate number is
        perfectly fine for this initial estimate.
      </p>
    </div>
  )
}

export default PropertyStep