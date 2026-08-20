import {
  Download,
  FileText,
  Leaf,
  ShieldCheck,
  SunMedium,
  Zap,
} from 'lucide-react'

interface SolarReportProps {
  capacity: number
  monthlyBill: number
  location: string
  estimatedAnnualSavings: number
  estimatedGeneration: number
}

function SolarReport({
  capacity,
  monthlyBill,
  location,
  estimatedAnnualSavings,
  estimatedGeneration,
}: SolarReportProps) {
  const estimatedPanels = Math.ceil(capacity * 2)

  const estimatedAnnualGeneration =
    estimatedGeneration * 12

  const estimatedCO2Reduction = Math.round(
    estimatedAnnualGeneration * 0.7,
  )

  const estimatedSystemCost = Math.round(
    capacity * 65000,
  )

  return (
    <section className="gs-solar-report">
      <div className="gs-container">
        <div className="gs-report-card">
          <div className="gs-report-header">
            <div className="gs-report-title">
              <div className="gs-report-icon">
                <FileText
                  size={23}
                  strokeWidth={1.7}
                />
              </div>

              <div>
                <span className="gs-section-eyebrow">
                  Personalized estimate
                </span>

                <h2>Your solar report</h2>

                <p>
                  A simple overview of your estimated solar
                  opportunity.
                </p>
              </div>
            </div>

            <button
              type="button"
              className="gs-report-download"
              onClick={() =>
                window.print()
              }
            >
              <Download
                size={17}
                strokeWidth={1.8}
              />
              Save report
            </button>
          </div>

          <div className="gs-report-overview">
            <div>
              <span>Location</span>
              <strong>
                {location || 'Not specified'}
              </strong>
            </div>

            <div>
              <span>Monthly electricity bill</span>
              <strong>
                ₹{monthlyBill.toLocaleString('en-IN')}
              </strong>
            </div>

            <div>
              <span>Recommended capacity</span>
              <strong>{capacity} kW</strong>
            </div>
          </div>

          <div className="gs-report-metrics">
            <div className="gs-report-metric">
              <div className="gs-report-metric-icon">
                <SunMedium
                  size={20}
                  strokeWidth={1.7}
                />
              </div>

              <span>Estimated generation</span>

              <strong>
                {estimatedAnnualGeneration.toLocaleString(
                  'en-IN',
                )}{' '}
                kWh/year
              </strong>
            </div>

            <div className="gs-report-metric">
              <div className="gs-report-metric-icon">
                <Zap
                  size={20}
                  strokeWidth={1.7}
                />
              </div>

              <span>Estimated panels</span>

              <strong>{estimatedPanels} panels</strong>
            </div>

            <div className="gs-report-metric">
              <div className="gs-report-metric-icon">
                <Leaf
                  size={20}
                  strokeWidth={1.7}
                />
              </div>

              <span>CO₂ reduction</span>

              <strong>
                {estimatedCO2Reduction.toLocaleString(
                  'en-IN',
                )}{' '}
                kg/year
              </strong>
            </div>

            <div className="gs-report-metric">
              <div className="gs-report-metric-icon">
                <ShieldCheck
                  size={20}
                  strokeWidth={1.7}
                />
              </div>

              <span>Estimated system cost</span>

              <strong>
                ₹{estimatedSystemCost.toLocaleString(
                  'en-IN',
                )}
              </strong>
            </div>
          </div>

          <div className="gs-report-savings">
            <div>
              <span>Estimated annual savings</span>

              <strong>
                ₹{estimatedAnnualSavings.toLocaleString(
                  'en-IN',
                )}
              </strong>
            </div>

            <p>
              This estimate is based on the information entered
              into the solar calculator and is intended only as a
              starting point for planning.
            </p>
          </div>

          <div className="gs-report-footer">
            <p>
              Final system design, pricing and performance should
              be confirmed through a professional site assessment.
            </p>

            <a
              href="#contact"
              className="gs-report-contact"
            >
              Talk to Green Solar
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SolarReport