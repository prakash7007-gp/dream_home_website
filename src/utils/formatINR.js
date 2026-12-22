const formatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
})

/** e.g. 2500000 -> "₹25,00,000" */
export function formatINR(value) {
  const amount = Number.isFinite(Number(value)) ? Math.round(Number(value)) : 0
  return `₹${formatter.format(amount)}`
}

/** e.g. 6800000 -> "₹68 Lakhs", 12500000 -> "₹1.25 Cr" */
export function formatINRCompact(value) {
  const amount = Number(value) || 0
  if (amount >= 10000000) {
    const cr = amount / 10000000
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2).replace(/\.?0+$/, '')} Cr`
  }
  if (amount >= 100000) {
    const lakhs = amount / 100000
    return `₹${Number.isInteger(lakhs) ? lakhs : lakhs.toFixed(1).replace(/\.0$/, '')} Lakhs`
  }
  return formatINR(amount)
}

export function formatPercent(value) {
  const number = Number.isFinite(Number(value)) ? Number(value) : 0
  return `${Number.isInteger(number) ? number : number.toFixed(1)}%`
}
