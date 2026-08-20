import type { ReactNode } from 'react'

interface EmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
}

function EmptyState({
  title,
  description,
  icon,
  action,
}: EmptyStateProps) {
  return (
    <div className="gs-empty-state">
      {icon && (
        <div className="gs-empty-state-icon">
          {icon}
        </div>
      )}

      <h3 className="gs-empty-state-title">
        {title}
      </h3>

      {description && (
        <p className="gs-empty-state-description">
          {description}
        </p>
      )}

      {action && (
        <div className="gs-empty-state-action">
          {action}
        </div>
      )}
    </div>
  )
}

export default EmptyState