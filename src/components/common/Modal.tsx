import type { ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: ReactNode
}

function Modal({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) {
  if (!isOpen) {
    return null
  }

  return (
    <div
      className="gs-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        className="gs-modal"
        role="dialog"
        aria-modal="true"
        aria-label={title || 'Dialog'}
      >
        <div className="gs-modal-header">
          {title && (
            <h2 className="gs-modal-title">
              {title}
            </h2>
          )}

          <button
            type="button"
            className="gs-modal-close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={20} strokeWidth={1.8} />
          </button>
        </div>

        <div className="gs-modal-content">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal