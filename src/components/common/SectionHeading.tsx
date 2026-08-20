import type { HTMLAttributes, ReactNode } from 'react'

interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  eyebrow?: string
  title: string
  description?: string
  children?: ReactNode
}

function SectionHeading({
  eyebrow,
  title,
  description,
  children,
  className = '',
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={`gs-section-heading ${className}`}
      {...props}
    >
      {eyebrow && (
        <span className="gs-section-eyebrow">
          {eyebrow}
        </span>
      )}

      <h2 className="gs-section-title">
        {title}
      </h2>

      {description && (
        <p className="gs-section-description">
          {description}
        </p>
      )}

      {children}
    </div>
  )
}

export default SectionHeading