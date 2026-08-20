import { useMemo } from 'react'
import { SunMedium } from 'lucide-react'

interface RoofCanvasProps {
  width: number
  length: number
  panelCount: number
}

function RoofCanvas({
  width,
  length,
  panelCount,
}: RoofCanvasProps) {
  const columns = Math.min(
    8,
    Math.max(1, Math.ceil(Math.sqrt(panelCount))),
  )

  const rows = Math.ceil(panelCount / columns)

  const panelPositions = useMemo(
    () =>
      Array.from(
        { length: panelCount },
        (_, index) => ({
          id: index,
          row: Math.floor(index / columns),
          column: index % columns,
        }),
      ),
    [panelCount, columns],
  )

  return (
    <div className="gs-roof-canvas-component">
      <div className="gs-roof-canvas-label">
        <span>Roof dimensions</span>
        <strong>
          {width} × {length} ft
        </strong>
      </div>

      <div
        className="gs-roof-canvas-stage"
        aria-label="Interactive solar roof layout preview"
      >
        <div
          className="gs-roof-canvas-surface"
          style={{
            aspectRatio: `${Math.max(width, 1)} / ${Math.max(
              length,
              1,
            )}`,
          }}
        >
          <div
            className="gs-roof-canvas-panel-grid"
            style={{
              gridTemplateColumns: `repeat(${columns}, 1fr)`,
              gridTemplateRows: `repeat(${rows}, 1fr)`,
            }}
          >
            {panelPositions.map((panel) => (
              <div
                key={panel.id}
                className="gs-roof-canvas-panel"
              >
                <SunMedium
                  size={12}
                  strokeWidth={1.4}
                />
              </div>
            ))}
          </div>

          <div className="gs-roof-canvas-compass">
            <span>N</span>
          </div>
        </div>
      </div>

      <div className="gs-roof-canvas-info">
        <div>
          <span>Panels placed</span>
          <strong>{panelCount}</strong>
        </div>

        <div>
          <span>Layout</span>
          <strong>
            {rows} × {columns}
          </strong>
        </div>
      </div>
    </div>
  )
}

export default RoofCanvas