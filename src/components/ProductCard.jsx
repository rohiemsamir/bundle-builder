const images = import.meta.glob('../assets/*.png', {
  eager: true,
  import: 'default',
})

const money = (n) => `$${n.toFixed(2)}`
const SWATCHES = { white: '#ffffff', grey: '#9aa0a6', black: '#1f1f1f' }

function ProductCard({ product, bundle }) {
  const hasVariants = product.variants.length > 0
  const activeVariant = hasVariants ? bundle.activeVariants[product.id] : null
  const qty = bundle.getQty(product.id, activeVariant)
  const selected = bundle.isProductSelected(product)

  return (
    <div className={selected ? 'card selected' : 'card'}>
            {product.badge && <span className="badge">{product.badge}</span>}
      {product.image && (
        <img
          className="product-image"
          src={images[`../assets/${product.image}`]}
          alt={product.title}
        />
      )}
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <a
        className="learn-more"
        href="#"
        onClick={(e) => e.preventDefault()}
      >
        Learn More
      </a>

      {hasVariants && (
        <div className="variants">
          {product.variants.map((v) => (
            <button
              key={v.id}
              className={v.id === activeVariant ? 'active' : ''}
              aria-pressed={v.id === activeVariant}
              onClick={() => bundle.setActiveVariant(product.id, v.id)}
            >
              <span className="swatch" style={{ background: SWATCHES[v.id] }} />
              {v.label}
            </button>
          ))}
        </div>
      )}

      <div className="card-footer">
        <div className="stepper">
          <button
            aria-label={`Decrease ${product.title} quantity`}
            disabled={qty === 0}
            onClick={() => bundle.setQty(product.id, activeVariant, qty - 1)}
          >
            -
          </button>
          <span>{qty}</span>
          <button
            aria-label={`Increase ${product.title} quantity`}
            onClick={() => bundle.setQty(product.id, activeVariant, qty + 1)}
          >
            +
          </button>
        </div>

        <div className="prices">
          {product.comparePrice && (
            <span className="compare">{money(product.comparePrice)}</span>
          )}
          <span>{product.price === 0 ? 'FREE' : money(product.price)}</span>
        </div>
      </div>
    </div>
  )
}

export default ProductCard