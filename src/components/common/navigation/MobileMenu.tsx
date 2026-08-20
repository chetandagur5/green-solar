import { X } from 'lucide-react'


interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}


function MobileMenu({
  isOpen,
  onClose,
}: MobileMenuProps) {


  if (!isOpen) {
    return null
  }


  return (

    <div className="gs-mobile-menu">


      <div className="gs-mobile-menu-header">


        <span className="gs-mobile-menu-title">
          Green Solar
        </span>



        <button

          type="button"

          className="gs-mobile-menu-close"

          onClick={onClose}

        >

          <X
            size={22}
            strokeWidth={1.8}
          />

        </button>


      </div>



      <nav className="gs-mobile-menu-links">


        <a 
          href="#solutions"
          onClick={onClose}
        >
          Solutions
        </a>


        <a 
          href="#calculator"
          onClick={onClose}
        >
          Solar Calculator
        </a>


        <a 
          href="#projects"
          onClick={onClose}
        >
          Projects
        </a>


        <a 
          href="#products"
          onClick={onClose}
        >
          Products
        </a>


        <a 
          href="#contact"
          onClick={onClose}
        >
          Contact
        </a>


      </nav>



      <a

        href="#calculator"

        className="gs-mobile-menu-cta"

        onClick={onClose}

      >

        Get Solar Quote

      </a>



    </div>

  )

}


export default MobileMenu