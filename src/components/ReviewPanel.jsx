import { useState } from 'react'
import sealImg from '../assets/guarantee-seal.png'

const images = import.meta.glob('../assets/*.png', {
  eager: true,
  import: 'default',
})

const CATEGORIES = ['Cameras', 'Sensors', 'Accessories', 'Plan']

function ReviewPanel({ data, bundle }) {
  const [confirmed, setConfirmed] = useState(false)

  const lines = []
  data.products.forEach((product) => {
    if (product.variants.length === 0) {
      const qty = bundle.getQty(product.id, null)
      if (qty > 0) lines.push({ product, variant: null, qty })
    } else {
      product.variants.forEach((v) => {
        const qty = bundle.getQty(product.id, v.id)
        if (qty > 0) lines.push({ product, variant: v, qty })
      })
    }
  })

  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0)
  const original = lines.reduce(
    (sum, l) => sum + (l.product.comparePrice || l.product.price) * l.qty,
    0
  )
  const savings = original - total

  return (
    <div className="review">
      <div className="review-main">
        <div className="review-label">REVIEW</div>
        <h2>Your security system</h2>
        <p className="review-sub">
          Review your personalized protection system designed to keep what
          matters most safe.
        </p>

        {CATEGORIES.map((category) => {
          const items = lines.filter((l) => l.product.category === category)
          if (items.length === 0) return null
          return (
            <div key={category} className="review-group">
              <h4>{category}</h4>
              {items.map((l) => (
                <div key={l.product.id + (l.variant ? l.variant.id : '')}>
                  {l.product.image ? (
                    <img
                      className="review-thumb"
                      src={images[`../assets/${l.product.image}`]}
                      alt=""
                    />
                  ) : (
                    <svg
                      className="review-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6l8-3z" />
                    </svg>
                  )}
                  <span className="review-name">
                    {l.product.title}
                    {l.variant ? ` (${l.variant.label})` : ''}
                  </span>
                  <button
                    disabled={l.qty === 0}
                    onClick={() =>
                      bundle.setQty(
                        l.product.id,
                        l.variant ? l.variant.id : null,
                        l.qty - 1
                      )
                    }
                  >
                    -
                  </button>
                  <span>{l.qty}</span>
                  <button
                    onClick={() =>
                      bundle.setQty(
                        l.product.id,
                        l.variant ? l.variant.id : null,
                        l.qty + 1
                      )
                    }
                  >
                    +
                  </button>
                  <span className="line-price">
                    {l.product.comparePrice && (
                      <s>
                        ${(l.product.comparePrice * l.qty).toFixed(2)}
                        {l.product.priceSuffix}
                      </s>
                    )}{' '}
                    {l.product.price === 0
                      ? 'FREE'
                      : `$${(l.product.price * l.qty).toFixed(2)}${
                          l.product.priceSuffix ?? ''
                        }`}
                  </span>
                </div>
              ))}
            </div>
          )
        })}

        <div className="shipping-row">
          <span>Fast Shipping</span>
          <span>
            <s>$5.99</s> FREE
          </span>
        </div>
      </div>

      <div className="review-summary">
        <div className="total-row">
          <img
            className="seal"
            src={sealImg}
            alt="100% Wyze satisfaction guarantee"
          />
          <div className="returns">
            <strong>30-day hassle-free returns</strong>
            <span>
              If you're not totally in love with the product, we will refund
              you 100%.
            </span>
          </div>
          <div className="total">
            <span className="financing">as low as $19.19/mo</span>
            <div>
              <s>${original.toFixed(2)}</s> <strong>${total.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        <p>
          Congrats! You're saving ${savings.toFixed(2)} on your security
          bundle!
        </p>

        <button
          className="checkout"
          disabled={lines.length === 0}
          onClick={() => setConfirmed(true)}
        >
          Checkout
        </button>
        {confirmed && (
          <div className="checkout-confirm" role="status">
            Thanks! This is a prototype, so no order was placed.
          </div>
        )}

        <div>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              bundle.saveSystem()
            }}
          >
            {bundle.justSaved ? 'Saved ✓' : 'Save my system for later'}
          </a>
        </div>
      </div>
    </div>
  )
}

export default ReviewPanel