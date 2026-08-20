import {
  Leaf,
  ShieldCheck,
  Sparkles,
  TrendingDown,
} from 'lucide-react'

const benefits = [
  {
    icon: TrendingDown,
    title: 'Lower energy costs',
    description:
      'Generate more of your own electricity and reduce dependence on grid power.',
  },
  {
    icon: Leaf,
    title: 'Cleaner energy',
    description:
      'Use renewable sunlight to reduce the carbon impact of everyday electricity use.',
  },
  {
    icon: ShieldCheck,
    title: 'More energy control',
    description:
      'A well-designed solar system can give your property greater control over long-term energy costs.',
  },
  {
    icon: Sparkles,
    title: 'Smarter property',
    description:
      'Turn unused rooftop space into a productive part of your energy system.',
  },
]

function RoofBenefits() {
  return (
    <div className="gs-roof-benefits">
      <div className="gs-roof-benefits-header">
        <span className="gs-section-eyebrow">
          Why solar
        </span>

        <h3>
          More from the roof
          <br />
          you already have.
        </h3>

        <p>
          Solar is not only about panels. It is about making
          better use of your property and building a more
          predictable energy future.
        </p>
      </div>

      <div className="gs-roof-benefits-grid">
        {benefits.map((benefit) => {
          const Icon = benefit.icon

          return (
            <article
              key={benefit.title}
              className="gs-roof-benefit-card"
            >
              <div className="gs-roof-benefit-icon">
                <Icon
                  size={20}
                  strokeWidth={1.7}
                />
              </div>

              <h4>{benefit.title}</h4>

              <p>{benefit.description}</p>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default RoofBenefits