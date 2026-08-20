import {
  ArrowUpRight,
  Building2,
  Home,
  Zap,
} from 'lucide-react'

const projects = [
  {
    icon: Home,
    type: 'Residential',
    location: 'Ahmedabad, Gujarat',
    capacity: '8.2 kW',
    result: '72% lower grid consumption',
  },
  {
    icon: Building2,
    type: 'Commercial',
    location: 'Pune, Maharashtra',
    capacity: '42 kW',
    result: '₹8.6L estimated annual savings',
  },
  {
    icon: Zap,
    type: 'Industrial',
    location: 'Jaipur, Rajasthan',
    capacity: '120 kW',
    result: '156 MWh estimated annual generation',
  },
]

function ProjectsPreview() {
  return (
    <section className="gs-projects-preview" id="projects">
      <div className="gs-container">
        <div className="gs-projects-heading">
          <div>
            <span className="gs-section-eyebrow">
              Selected projects
            </span>

            <h2 className="gs-section-title">
              Real spaces.
              <br />
              <span>Real energy impact.</span>
            </h2>
          </div>

          <p className="gs-projects-intro">
            Explore examples of solar systems designed around
            different properties, energy needs and long-term
            performance goals.
          </p>
        </div>

        <div className="gs-projects-grid">
          {projects.map((project) => {
            const Icon = project.icon

            return (
              <article
                key={`${project.type}-${project.location}`}
                className="gs-project-card"
              >
                <div className="gs-project-visual">
                  <div className="gs-project-sky">
                    <div className="gs-project-sun" />
                  </div>

                  <div className="gs-project-building">
                    <div className="gs-project-roof" />

                    <div className="gs-project-panels">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>

                    <div className="gs-project-building-body">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>

                  <div className="gs-project-type">
                    <Icon size={15} strokeWidth={1.8} />
                    {project.type}
                  </div>
                </div>

                <div className="gs-project-content">
                  <div className="gs-project-meta">
                    <span>{project.location}</span>
                    <strong>{project.capacity}</strong>
                  </div>

                  <h3>{project.result}</h3>

                  <a
                    href="#project-details"
                    className="gs-project-link"
                  >
                    View project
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

export default ProjectsPreview