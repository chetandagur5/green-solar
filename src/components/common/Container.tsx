import type { HTMLAttributes, ReactNode } from 'react'

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

function Container({
  children,
  className = '',
  ...props
}: ContainerProps) {
  return (
    <div
      className={`gs-container ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Container