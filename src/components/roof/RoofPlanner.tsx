import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Minus,
  Plus,
  RotateCcw,
  SunMedium,
} from 'lucide-react'

function RoofPlanner() {
  const [roofWidth, setRoofWidth] = useState(30)
  const [roofLength, setRoofLength] = useState(40)
  const [panelCount, setPanelCount] = useState(12)

  const roofArea = roofWidth * roofLength

  const estimatedCapacity = useMemo(
    () => Number((panelCount * 0.45).toFixed(1)),
    [panelCount],
  )

  const estimatedGeneration = Math.round(
    estimatedCapacity * 4.2 * 30,
  )

  const increasePanels = () => {
    setPanelCount((current) =>
      Math.min(100, current + 1),
    )
  }

  const decreasePanels = () => {
    setPanelCount((current) =>
      Math.max(1, current - 1),
    )
  }

  const resetPlanner = () => {
    setRoofWidth(30)
    setRoofLength(40)
    setPanelCount(12)
  }

  return (
    <section className="gs-roof-planner">
      <div className="gs-container">
        <div className="gs-roof-planner-header">
          <div>
            <span className="gs-section-eyebrow">
              Interactive roof planning
            </span>

            <h2 className="gs-section-title">
              Visualize your
              <br />
              <span>solar layout.</span>
            </h2>

            <p className="gs-roof-planner-intro">
              Adjust the roof dimensions and panel count to get
              an early visual idea of how a solar installation
              could fit on your property.
            </p>
          </div>

          <button
            type="button"
            className="gs-roof-reset"
            onClick={resetPlanner}
          >
            <RotateCcw size={16} strokeWidth={1.8} />
            Reset
          </button>
        </div>

        <div className="gs-roof-planner-layout">
          <div className="gs-roof-preview">
            <div className="gs-roof-preview-top">
              <span>Roof layout</span>

              <span className="gs-roof-area">
                {roofArea.toLocaleString('en-IN')} sq ft
              </span>
            </div>

            <div className="gs-roof-canvas">
              <div className="gs-roof-outline">
                <div
                  className="gs-roof-panels-grid"
                  style={{
                    gridTemplateColumns: `repeat(${Math.min(
                      6,
                      Math.max(1, Math.ceil(panelCount / 2)),
                    )}, 1fr)`,
                  }}
                >
                  {Array.from({
                    length: panelCount,
                  }).map((_, index) => (
                    <span key={index}>
                      <SunMedium
                        size={13}
                        strokeWidth={1.5}
                      />
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="gs-roof-preview-legend">
              <span>
                <i />
                Solar panels
              </span>

              <span>
                <i className="gs-roof-legend-roof" />
                Available roof area
              </span>
            </div>
          </div>

          <div className="gs-roof-controls">
            <div className="gs-roof-control-group">
              <div className="gs-roof-control-heading">
                <div>
                  <span>Roof width</span>
                  <strong>{roofWidth} ft</strong>
                </div>

                <div className="gs-roof-control-buttons">
                  <button
                    type="button"
                    onClick={() =>
                      setRoofWidth((current) =>
                        Math.max(10, current - 5),
                      )
                    }
                    aria-label="Decrease roof width"
                  >
                    <Minus size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setRoofWidth((current) =>
                        Math.min(200, current + 5),
                      )
                    }
                    aria-label="Increase roof width"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <input
                type="range"
                min="10"
                max="200"
                step="5"
                value={roofWidth}
                onChange={(event) =>
                  setRoofWidth(Number(event.target.value))
                }
              />
            </div>

            <div className="gs-roof-control-group">
              <div className="gs-roof-control-heading">
                <div>
                  <span>Roof length</span>
                  <strong>{roofLength} ft</strong>
                </div>

                <div className="gs-roof-control-buttons">
                  <button
                    type="button"
                    onClick={() =>
                      setRoofLength((current) =>
                        Math.max(10, current - 5),
                      )
                    }
                    aria-label="Decrease roof length"
                  >
                    <Minus size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setRoofLength((current) =>
                        Math.min(200, current + 5),
                      )
                    }
                    aria-label="Increase roof length"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <input
                type="range"
                min="10"
                max="200"
                step="5"
                value={roofLength}
                onChange={(event) =>
                  setRoofLength(Number(event.target.value))
                }
              />
            </div>

            <div className="gs-roof-control-group">
              <div className="gs-roof-control-heading">
                <div>
                  <span>Solar panels</span>
                  <strong>{panelCount}</strong>
                </div>

                <div className="gs-roof-control-buttons">
                  <button
                    type="button"
                    onClick={decreasePanels}
                    aria-label="Decrease panel count"
                  >
                    <Minus size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={increasePanels}
                    aria-label="Increase panel count"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <input
                type="range"
                min="1"
                max="100"
                step="1"
                value={panelCount}
                onChange={(event) =>
                  setPanelCount(Number(event.target.value))
                }
              />
            </div>

            <div className="gs-roof-estimate">
              <div>
                <span>Estimated system</span>
                <strong>{estimatedCapacity} kW</strong>
              </div>

              <div>
                <span>Monthly generation</span>
                <strong>
                  {estimatedGeneration.toLocaleString(
                    'en-IN',
                  )}{' '}
                  kWh
                </strong>
              </div>
            </div>

            <a
              href="#calculator"
              className="gs-roof-cta"
            >
              Continue with solar estimate
              <ArrowRight size={17} strokeWidth={1.8} />
            </a>

            <p className="gs-roof-disclaimer">
              This planner is a visual planning tool. Final panel
              placement must account for structural conditions,
              shading, setbacks, orientation and professional
              site assessment.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RoofPlanner