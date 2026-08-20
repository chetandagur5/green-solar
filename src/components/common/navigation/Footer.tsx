import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react'


function Footer() {

  const currentYear = new Date().getFullYear()


  return (

    <footer className="gs-footer">

      <div className="gs-footer-inner">


        <div className="gs-footer-main">


          <div className="gs-footer-brand">


            <a
              href="/"
              className="gs-brand"
              aria-label="Green Solar home"
            >

              <span className="gs-brand-mark">
                <span className="gs-brand-mark-dot" />
              </span>


              <span className="gs-brand-name">
                Green Solar
              </span>


            </a>



            <p className="gs-footer-description">

              Smart solar solutions designed for homes and
              businesses. Clean energy, lower electricity
              costs, and a sustainable future.

            </p>




            <a
              href="mailto:_______@gmail.com"
              className="gs-footer-email"
            >

              <Mail 
                size={17}
                strokeWidth={1.8}
              />

              _______@gmail.com

            </a>





            <a
              href="tel:+91xxxxxxxxxx"
              className="gs-footer-email"
            >

              <Phone
                size={17}
                strokeWidth={1.8}
              />

              +91xxxxxxxxxx

            </a>





            <div className="gs-footer-email">

              <MapPin
                size={17}
                strokeWidth={1.8}
              />

              Bharatpur, Rajasthan, India

            </div>



          </div>





          <div className="gs-footer-column">

            <h3>
              Explore
            </h3>


            <a href="#solutions">
              Solutions
            </a>


            <a href="#solar-calculator">
              Solar Calculator
            </a>


            <a href="#projects">
              Projects
            </a>


            <a href="#products">
              Products
            </a>


          </div>







          <div className="gs-footer-column">


            <h3>
              Services
            </h3>


            <a href="#">
              Residential Solar
            </a>


            <a href="#">
              Commercial Solar
            </a>


            <a href="#">
              Solar Consultation
            </a>


            <a href="#">
              Solar Maintenance
            </a>


          </div>







          <div className="gs-footer-column">


            <h3>
              Contact
            </h3>


            <a href="#contact">
              Contact Us
            </a>



            <p>

              Mon - Sat

              <br />

              9:00 AM - 5:00 PM

            </p>





            <a
              href="tel:+91xxxxxxxxxx"
            >

              Call Now


              <ArrowUpRight
                size={15}
                strokeWidth={1.8}
              />


            </a>



          </div>




        </div>







        <div className="gs-footer-bottom">


          <p>

            © {currentYear} Green Solar.
            All rights reserved.

          </p>



          <p className="gs-developed-by">

            Designed & Developed by
            <br />
            <strong>
              Chetan Dagur
            </strong>

          </p>



        </div>




      </div>


    </footer>

  )

}


export default Footer