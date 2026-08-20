import { useState, useEffect } from 'react'

import './App.css'


import Navbar from './components/common/navigation/Navbar'
import MobileMenu from './components/common/navigation/MobileMenu'
import Footer from './components/common/navigation/Footer'


import Hero from './components/home/Hero'
import HomeCTA from './components/home/HomeCTA'
import MiniSolarCalculator from './components/home/MiniSolarCalculator'
import ProductPreview from './components/home/ProductPreview'
import ProjectsPreview from './components/home/ProjectsPreview'
import SavingsPreview from './components/home/SavingsPreview'
import SolutionsPreview from './components/home/SolutionsPreview'


import EnergyFlow from './components/EnergyFlow'
import SolarIntelligence from './components/SolarIntelligence'
import ImpactSection from './components/ImpactSection'


import CalculatorWizard from './components/calculator/CalculatorWizard'


import RoofPlanner from './components/roof/RoofPlanner'
import RoofBenefits from './components/roof/RoofBenefits'
import RoofSpecs from './components/roof/RoofSpecs'



function App() {
    useEffect(() => {

    const moveGlow = (e: MouseEvent) => {

      document.documentElement.style.setProperty(
        "--mouse-x",
        `${e.clientX}px`
      )

      document.documentElement.style.setProperty(
        "--mouse-y",
        `${e.clientY}px`
      )

    }


    window.addEventListener(
      "mousemove",
      moveGlow
    )


    return () => {

      window.removeEventListener(
        "mousemove",
        moveGlow
      )

    }


  }, [])


  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)



  return (

    <div className="gs-app">


      <Navbar
        onMenuClick={() => setMobileMenuOpen(true)}
      />



      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />



      <main>


        <section id="home">
          <Hero />
        </section>



        <SolutionsPreview />



        <EnergyFlow />



        <SolarIntelligence />



        <ImpactSection />



        <ProductPreview />



        <ProjectsPreview />



        <SavingsPreview />



        <MiniSolarCalculator />



        <section id="solar-calculator">
          <CalculatorWizard />
        </section>



        <section id="roof-planner">
          <RoofPlanner />
        </section>



        <section id="roof-benefits">
          <RoofBenefits />
        </section>



        <section id="roof-specs">
          <RoofSpecs />
        </section>



        <HomeCTA />


      </main>



      <Footer />


    </div>

  )

}


export default App