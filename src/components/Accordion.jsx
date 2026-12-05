import ProductCard from './ProductCard'
const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const ICONS = {
  cameras: (
    <svg {...svgProps}>
      <rect x="3" y="7" width="18" height="12" rx="2" />
      <circle cx="12" cy="13" r="3" />
      <path d="M8 7l1.5-2h5L16 7" />
    </svg>
  ),
  plan: (
    <svg {...svgProps}>
      <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6l8-3z" />
    </svg>
  ),
  sensors: (
    <svg {...svgProps}>
      <circle cx="12" cy="12" r="2" />
      <path d="M7.5 7.5a6 6 0 0 0 0 9M16.5 7.5a6 6 0 0 1 0 9" />
    </svg>
  ),
  extras: (
    <svg {...svgProps}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  ),
}

function Accordion({ data, bundle, openStep, setOpenStep }) {
  return (
    <div className="accordion">
      {data.steps.map((step, index) => {
        const isOpen = openStep === step.id
        const products = data.products.filter((p) => p.step === step.id)
        const selectedCount = products.filter((p) =>
          bundle.isProductSelected(p)
        ).length

        return (
          <div key={step.id} className="step">
                        <div className="step-label">
              STEP {index + 1} OF {data.steps.length}
            </div>
            <button
              className="step-header"
                            aria-expanded={isOpen}
              onClick={() => setOpenStep(isOpen ? null : step.id)}
            >
              <span className="step-title">
                {ICONS[step.id]}
                {step.title}
              </span>
              <span>
                {selectedCount} selected {isOpen ? '▲' : '▼'}
              </span>
            </button>

            {isOpen && (
              <div className="step-body">
                <div className="cards">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      bundle={bundle}
                    />
                  ))}
                </div>
                {step.nextLabel && (
                  <button
                    className="next-btn"
                    onClick={() => setOpenStep(data.steps[index + 1].id)}
                  >
                    {step.nextLabel}
                  </button>
                )}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default Accordion