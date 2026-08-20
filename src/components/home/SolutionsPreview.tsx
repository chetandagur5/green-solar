import {
  ArrowUpRight,
  Building2,
  Home,
  SunMedium,
} from 'lucide-react'

const solutions = [
  {
    icon: Home,
    title: 'Residential Solar',
    description:
      'Turn your rooftop into a clean energy source and take control of your household electricity costs.',
    href: '#residential',
  },
  {
    icon: Building2,
    title: 'Commercial Solar',
    description:
      'Smart solar systems built to reduce operating costs and support the energy needs of growing businesses.',
    href: '#commercial',
  },
  {
    icon: SunMedium,
    title: 'Solar + Storage',
    description:
      'Combine solar generation with battery storage for greater energy independence and backup power.',
    href: '#battery',
  },
]

function SolutionsPreview() {
  return (
    <section className="gs-solutions" id="solutions">
      <div className="gs-container">
        <div className="gs-solutions-heading">
          <div>
            <span className="gs-section-eyebrow">
              Solar solutions
            </span>

            <h2 className="gs-section-title">
              Designed around
              <br />
              <span>how you live.</span>
            </h2>
          </div>

          <p className="gs-solutions-intro">
            From a single rooftop to a large commercial site,
            Green Solar creates practical energy systems around
            your needs, your property and your long-term goals.
          </p>
        </div>

        <div className="gs-solutions-grid">
          {solutions.map((solution) => {
            const Icon = solution.icon

            return (
              <article
                key={solution.title}
                className="gs-solution-card"
              >
                <div className="gs-solution-icon">
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <div className="gs-solution-content">
                  <h3>{solution.title}</h3>

                  <p>{solution.description}</p>

                  <a
                    href={solution.href}
                    className="gs-solution-link"
                  >
                    Explore solution
                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.8}
                    />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default SolutionsPreview