import { MapPin } from 'lucide-react'

interface LocationStepProps {
  location: string
  onLocationChange: (value: string) => void
}

function LocationStep({
  location,
  onLocationChange,
}: LocationStepProps) {
  return (
    <div className="gs-calculator-step-content">
      <div className="gs-calculator-step-icon">
        <MapPin size={22} strokeWidth={1.7} />
      </div>

      <span className="gs-section-eyebrow">
        Your location
      </span>

      <h2>
        Where will your
        <br />
        solar system be?
      </h2>

      <p>
        Your city helps us make future solar estimates more
        relevant to local sunlight and generation conditions.
      </p>

      <label
        htmlFor="solar-location"
        className="gs-calculator-label"
      >
        City
      </label>

      <div className="gs-location-input-wrap">
        <MapPin size={19} strokeWidth={1.7} />

        <input
          id="solar-location"
          type="text"
          placeholder="e.g. Ahmedabad"
          value={location}
          onChange={(event) =>
            onLocationChange(event.target.value)
          }
        />
      </div>

      <div className="gs-location-suggestions">
        <span>Popular examples:</span>

        <button
          type="button"
          onClick={() => onLocationChange('Ahmedabad')}
        >
          Ahmedabad
        </button>

        <button
          type="button"
          onClick={() => onLocationChange('Mumbai')}
        >
          Mumbai
        </button>

        <button
          type="button"
          onClick={() => onLocationChange('Delhi')}
        >
          Delhi
        </button>

        <button
          type="button"
          onClick={() => onLocationChange('Jaipur')}
        >
          Jaipur
        </button>
      </div>

      <div className="gs-location-note">
        <strong>Why we ask</strong>

        <p>
          Solar generation varies by location. Your city will be
          used as an input for the detailed estimate later.
        </p>
      </div>
    </div>
  )
}

export default LocationStep