import { ArrowRight, BatteryCharging, SunMedium } from 'lucide-react'

const products = [
  {
    icon: SunMedium,
    category: 'Solar Panels',
    name: 'High-Efficiency Panels',
    description:
      'Modern monocrystalline panels designed for strong performance and reliable long-term generation.',
    specs: 'Up to 23% efficiency',
  },
  {
    icon: BatteryCharging,
    category: 'Energy Storage',
    name: 'Home Battery',
    description:
      'Store excess solar energy and use it when you need backup power or greater energy independence.',
    specs: 'Modular storage',
  },
]

function ProductPreview() {
  return (
    <section className="gs-products-preview" id="products">
      <div className="gs-container">
        <div className="gs-products-heading">
          <div>
            <span className="gs-section-eyebrow">
              Solar technology
            </span>

            <h2 className="gs-section-title">
              Built for better
              <br />
              <span>energy.</span>
            </h2>
          </div>

          <a
            href="#all-products"
            className="gs-products-view-all"
          >
            View all products
            <ArrowRight size={17} strokeWidth={1.8} />
          </a>
        </div>

        <div className="gs-products-grid">
          {products.map((product) => {
            const Icon = product.icon

            return (
              <article
                key={product.name}
                className="gs-product-preview-card"
              >
                <div className="gs-product-preview-visual">
                  <div className="gs-product-preview-icon">
                    <Icon size={30} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="gs-product-preview-content">
                  <span className="gs-product-preview-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <div className="gs-product-preview-footer">
                    <span>{product.specs}</span>

                    <a
                      href="#product-details"
                      aria-label={`View ${product.name}`}
                    >
                      <ArrowRight
                        size={18}
                        strokeWidth={1.8}
                      />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ProductPreview