import { useState } from 'react'

const STORAGE_KEY = 'bundle-builder-system'

const defaultQuantities = {
  'cam-v4:white': 1,
  'cam-pan-v3:white': 2,
  'motion-sensor': 2,
  'sense-hub': 1,
  'microsd-256': 2,
  'cam-unlimited': 1,
}

const defaultVariants = {
  'cam-v4': 'white',
  'cam-pan-v3': 'white',
  'cam-floodlight-v2': 'white',
  'battery-cam-pro': 'white',
}

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function useBundle() {
  const [saved] = useState(loadSaved)
  const [quantities, setQuantities] = useState(
    saved?.quantities ?? defaultQuantities
  )
  const [activeVariants, setActiveVariants] = useState(
    saved?.activeVariants ?? defaultVariants
  )
  const [justSaved, setJustSaved] = useState(false)

  const keyOf = (productId, variantId) =>
    variantId ? `${productId}:${variantId}` : productId

  const getQty = (productId, variantId) =>
    quantities[keyOf(productId, variantId)] || 0

  const setQty = (productId, variantId, value) => {
    const key = keyOf(productId, variantId)
    setQuantities((prev) => ({ ...prev, [key]: Math.max(0, value) }))
  }

  const setActiveVariant = (productId, variantId) =>
    setActiveVariants((prev) => ({ ...prev, [productId]: variantId }))

  const isProductSelected = (product) => {
    if (product.variants.length === 0) return getQty(product.id, null) > 0
    return product.variants.some((v) => getQty(product.id, v.id) > 0)
  }

  const saveSystem = () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ quantities, activeVariants })
      )
      setJustSaved(true)
      setTimeout(() => setJustSaved(false), 2000)
    } catch {
      // storage unavailable
    }
  }

  return {
    quantities,
    getQty,
    setQty,
    activeVariants,
    setActiveVariant,
    isProductSelected,
    saveSystem,
    justSaved,
  }
}