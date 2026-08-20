import { TrendingUp } from 'lucide-react'

interface ROIChartProps {
  annualSavings: number
  systemCost?: number
  years?: number
}

function ROIChart({
  annualSavings,
  systemCost = 325000,
  years = 10,
}: ROIChartProps) {
  const chartPoints = Array.from(
    { length: years + 1 },
    (_, index) =>
      Math.min(systemCost * 1.7, annualSavings * index),
  )

  const maxValue = Math.max(
    systemCost,
    chartPoints[chartPoints.length - 1] || 0,
    1,
  )

  return (
    <div className="gs-roi-chart">
      <div className="gs-roi-chart-header">
        <div>
          <span className="gs-section-eyebrow">
            Long-term value
          </span>

          <h3>Estimated return on solar</h3>

          <p>
            See how cumulative energy savings can build over
            time.
          </p>
        </div>

        <div className="gs-roi-chart-icon">
          <TrendingUp size={21} strokeWidth={1.7} />
        </div>
      </div>

      <div className="gs-roi-chart-area">
        <div className="gs-roi-y-axis">
          <span>
            ₹
            {Math.round(
              maxValue / 1000,
            ).toLocaleString('en-IN')}
            K
          </span>

          <span>
            ₹
            {Math.round(
              maxValue / 2 / 1000,
            ).toLocaleString('en-IN')}
            K
          </span>

          <span>₹0</span>
        </div>

        <div className="gs-roi-chart-main">
          <div className="gs-roi-grid-lines">
            <span />
            <span />
            <span />
          </div>

          <div className="gs-roi-bars">
            {chartPoints.map((value, index) => {
              const height =
                (value / maxValue) * 100

              return (
                <div
                  key={index}
                  className="gs-roi-bar-column"
                >
                  <div className="gs-roi-bar-track">
                    <div
                      className="gs-roi-bar"
                      style={{
                        height: `${Math.max(
                          2,
                          height,
                        )}%`,
                      }}
                    />
                  </div>

                  <span>
                    {index === 0
                      ? 'Now'
                      : `Y${index}`}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="gs-roi-summary">
        <div>
          <span>Estimated system cost</span>

          <strong>
            ₹{systemCost.toLocaleString('en-IN')}
          </strong>
        </div>

        <div>
          <span>Annual savings</span>

          <strong>
            ₹{annualSavings.toLocaleString('en-IN')}
          </strong>
        </div>

        <div>
          <span>10-year value</span>

          <strong>
            ₹{Math.round(
              annualSavings * years,
            ).toLocaleString('en-IN')}
          </strong>
        </div>
      </div>

      <p className="gs-roi-note">
        Illustrative projection only. Actual return depends on
        system price, generation, electricity tariffs,
        maintenance and other project-specific factors.
      </p>
    </div>
  )
}

export default ROIChart