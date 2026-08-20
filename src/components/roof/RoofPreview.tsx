import {
  ArrowUpRight,
  Maximize2,
  SunMedium,
} from 'lucide-react'

interface RoofPreviewProps {
  width?: number
  length?: number
  panelCount?: number
}

function RoofPreview({
  width = 30,
  length = 40,
  panelCount = 12,
}: RoofPreviewProps) {
  const columns = Math.min(
    6,
    Math.max(1, Math.ceil(panelCount / 2)),
  )

  return (
    <div className="gs-roof-preview-component">
      <div className="gs-roof-preview-toolbar">
        <div>
          <span className="gs-section-eyebrow">
            Roof preview
          </span>

          <strong>
            {width} × {length} ft
          </strong>
        </div>

        <button
          type="button"
          aria-label="Expand roof preview"
        >
          <Maximize2
            size={16}
            strokeWidth={1.7}
          />
        </button>
      </div>

      <div className="gs-roof-preview-visual">
        <div className="gs-roof-preview-house">
          <div className="gs-roof-preview-roof">
            <div
              className="gs-roof-preview-panels"
              style={{
                gridTemplateColumns: `repeat(${columns}, 1fr)`,
              }}
            >
              {Array.from({
                length: panelCount,
              }).map((_, index) => (
                <span key={index}>
                  <SunMedium
                    size={11}
                    strokeWidth={1.4}
                  />
                </span>
              ))}
            </div>
          </div>

          <div className="gs-roof-preview-building">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="gs-roof-preview-sun">
          <SunMedium
            size={23}
            strokeWidth={1.5}
          />
        </div>

        <div className="gs-roof-preview-capacity">
          <span>Solar capacity</span>

          <strong>
            {(panelCount * 0.45).toFixed(1)} kW
          </strong>
        </div>
      </div>

      <div className="gs-roof-preview-footer">
        <div>
          <span>Panels</span>
          <strong>{panelCount}</strong>
        </div>

        <div>
          <span>Estimated output</span>

          <strong>
            {Math.round(
              panelCount * 0.45 * 4.2 * 30,
            ).toLocaleString('en-IN')}{' '}
            kWh/mo
          </strong>
        </div>

        <a href="#calculator">
          Plan your system

          <ArrowUpRight
            size={16}
            strokeWidth={1.8}
          />
        </a>
      </div>
    </div>
  )
}

export default RoofPreview