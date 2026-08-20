interface LoaderProps {
  size?: 'sm' | 'md' | 'lg'
  label?: string
}

function Loader({
  size = 'md',
  label = 'Loading...',
}: LoaderProps) {
  return (
    <div
      className={`gs-loader gs-loader-${size}`}
      role="status"
      aria-live="polite"
    >
      <span className="gs-loader-spinner" aria-hidden="true" />
      <span className="gs-loader-label">{label}</span>
    </div>
  )
}

export default Loader