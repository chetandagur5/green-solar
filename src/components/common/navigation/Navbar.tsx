import { Menu, Sun } from 'lucide-react'


interface NavbarProps {
  onMenuClick?: () => void
}


function Navbar({
  onMenuClick
}: NavbarProps) {


  return (

    <header className="gs-navbar">


      <div className="gs-navbar-inner">



        <a
          href="/"
          className="gs-brand"
          aria-label="Green Solar home"
        >

          <span className="gs-brand-mark">

            <Sun 
              size={20}
              strokeWidth={2}
            />

          </span>



          <span className="gs-brand-name">

            Green Solar

          </span>


        </a>




        <nav
          className="gs-navbar-links"
          aria-label="Main navigation"
        >

          <a href="#solutions">
            Solutions
          </a>


          <a href="#calculator">
            Solar Calculator
          </a>


          <a href="#projects">
            Projects
          </a>


          <a href="#products">
            Products
          </a>


          <a href="#contact">
            Contact
          </a>


        </nav>





        <div className="gs-navbar-actions">



          <a
            href="#calculator"
            className="gs-navbar-cta"
          >

            Get Solar Quote

          </a>





          <button

            type="button"

            className="gs-navbar-menu"

            aria-label="Open navigation menu"

            onClick={onMenuClick}

          >

            <Menu
              size={22}
              strokeWidth={1.8}
            />

          </button>



        </div>



      </div>


    </header>

  )

}


export default Navbar