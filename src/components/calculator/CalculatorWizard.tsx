import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Sun } from 'lucide-react'

type CalculatorData = {
  monthlyBill: number
  propertyType: 'home' | 'business'
  roofArea: number
  location: string
}

const initialData: CalculatorData = {
  monthlyBill: 5000,
  propertyType: 'home',
  roofArea: 1000,
  location: '',
}

function CalculatorWizard() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<CalculatorData>(initialData)

  const totalSteps = 3

  const nextStep = () => {
    setStep((current) => Math.min(totalSteps, current + 1))
  }

  const previousStep = () => {
    setStep((current) => Math.max(1, current - 1))
  }

  const updateData = <K extends keyof CalculatorData>(
    key: K,
    value: CalculatorData[K],
  ) => {
    setData((current) => ({
      ...current,
      [key]: value,
    }))
  }

  return (
    <section className="gs-calculator-wizard">
      <div className="gs-container">
        <div className="gs-calculator-shell">
          <div className="gs-calculator-header">
            <div className="gs-calculator-brand">
              <span className="gs-brand-mark">
                <Sun size={19} strokeWidth={1.8} />
              </span>

              <span>Green Solar Planner</span>
            </div>

            <span className="gs-calculator-step">
              Step {step} of {totalSteps}
            </span>
          </div>

          <div className="gs-calculator-progress">
            {Array.from({ length: totalSteps }).map((_, index) => (
              <span
                key={index}
                className={
                  index + 1 <= step
                    ? 'is-active'
                    : ''
                }
              />
            ))}
          </div>

          <div className="gs-calculator-body">
            {step === 1 && (
              <div className="gs-calculator-step-content">
                <span className="gs-section-eyebrow">
                  Your energy usage
                </span>

                <h2>
                  How much do you
                  <br />
                  spend on electricity?
                </h2>

                <p>
                  Your average monthly bill helps us create an
                  initial solar system estimate.
                </p>

                <label
                  htmlFor="wizard-monthly-bill"
                  className="gs-calculator-label"
                >
                  Monthly electricity bill
                </label>

                <div className="gs-calculator-input-wrap">
                  <span>₹</span>

                  <input
                    id="wizard-monthly-bill"
                    type="number"
                    min="500"
                    step="500"
                    value={data.monthlyBill}
                    onChange={(event) =>
                      updateData(
                        'monthlyBill',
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
                  value={data.monthlyBill}
                  onChange={(event) =>
                    updateData(
                      'monthlyBill',
                      Number(event.target.value),
                    )
                  }
                  aria-label="Monthly electricity bill"
                />
              </div>
            )}

            {step === 2 && (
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
                  This helps us understand the type of solar
                  installation you are planning.
                </p>

                <div className="gs-property-options">
                  <button
                    type="button"
                    className={
                      data.propertyType === 'home'
                        ? 'is-selected'
                        : ''
                    }
                    onClick={() =>
                      updateData('propertyType', 'home')
                    }
                  >
                    <strong>Home</strong>
                    <span>
                      Residential rooftop installation
                    </span>

                    {data.propertyType === 'home' && (
                      <Check size={18} />
                    )}
                  </button>

                  <button
                    type="button"
                    className={
                      data.propertyType === 'business'
                        ? 'is-selected'
                        : ''
                    }
                    onClick={() =>
                      updateData('propertyType', 'business')
                    }
                  >
                    <strong>Business</strong>
                    <span>
                      Commercial or office installation
                    </span>

                    {data.propertyType === 'business' && (
                      <Check size={18} />
                    )}
                  </button>
                </div>

                <label
                  htmlFor="wizard-roof-area"
                  className="gs-calculator-label"
                >
                  Approximate usable roof area
                </label>

                <div className="gs-calculator-input-wrap">
                  <input
                    id="wizard-roof-area"
                    type="number"
                    min="100"
                    step="50"
                    value={data.roofArea}
                    onChange={(event) =>
                      updateData(
                        'roofArea',
                        Math.max(
                          100,
                          Number(event.target.value) || 100,
                        ),
                      )
                    }
                  />

                  <span>sq ft</span>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="gs-calculator-step-content">
                <span className="gs-section-eyebrow">
                  Your location
                </span>

                <h2>
                  Where will your
                  <br />
                  solar system be?
                </h2>

                <p>
                  Enter your city so a future detailed estimate
                  can account for local solar conditions.
                </p>

                <label
                  htmlFor="wizard-location"
                  className="gs-calculator-label"
                >
                  City
                </label>

                <input
                  id="wizard-location"
                  className="gs-calculator-text-input"
                  type="text"
                  placeholder="e.g. Ahmedabad"
                  value={data.location}
                  onChange={(event) =>
                    updateData(
                      'location',
                      event.target.value,
                    )
                  }
                />

                <div className="gs-calculator-preview">
                  <span>Starting estimate</span>

                  <strong>
                    {Math.max(
                      1,
                      Math.min(
                        20,
                        data.monthlyBill / 960,
                      ),
                    ).toFixed(1)}{' '}
                    kW
                  </strong>

                  <p>
                    Based on your current electricity usage and
                    property details.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="gs-calculator-footer">
            {step > 1 ? (
              <button
                type="button"
                className="gs-calculator-back"
                onClick={previousStep}
              >
                <ArrowLeft size={17} />
                Back
              </button>
            ) : (
              <span />
            )}

            {step < totalSteps ? (
              <button
                type="button"
                className="gs-calculator-next"
                onClick={nextStep}
              >
                Continue
                <ArrowRight size={17} />
              </button>
            ) : (
              <button
                type="button"
                className="gs-calculator-next"
                onClick={() => {
                  console.log(
                    'Solar calculator data:',
                    data,
                  )
                }}
              >
                View estimate
                <ArrowRight size={17} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CalculatorWizard