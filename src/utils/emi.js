/**
 * EMI = P × r × (1+r)^n / ((1+r)^n − 1)
 * where r = annual rate / 12 / 100 and n = years × 12.
 * At a 0% rate, EMI = P / n.
 */
export function calculateEMI(principal, annualRate, years) {
  const P = Number.isFinite(Number(principal)) ? Math.max(0, Number(principal)) : 0
  const n = Math.max(1, Math.round((Number(years) || 0) * 12))
  const r = (Number(annualRate) || 0) / 12 / 100

  let emi
  if (r === 0) {
    emi = P / n
  } else {
    const factor = Math.pow(1 + r, n)
    emi = (P * r * factor) / (factor - 1)
  }

  const totalPayment = emi * n
  return {
    principal: P,
    months: n,
    emi,
    totalPayment,
    totalInterest: Math.max(0, totalPayment - P),
  }
}

/**
 * Computes yearly principal/interest amortization breakdown.
 */
export function buildAmortizationSchedule(principal, annualRate, years) {
  const P = Number.isFinite(Number(principal)) ? Math.max(0, Number(principal)) : 0
  const totalYears = Math.max(1, Math.round(Number(years) || 1))
  const r = (Number(annualRate) || 0) / 12 / 100
  const { emi } = calculateEMI(P, annualRate, totalYears)

  let balance = P
  const rows = []

  for (let year = 1; year <= totalYears; year++) {
    let yearPrincipal = 0
    let yearInterest = 0

    for (let month = 1; month <= 12; month++) {
      if (balance <= 0) break
      const interestPaid = r === 0 ? 0 : balance * r
      const principalPaid = Math.min(balance, Math.max(0, emi - interestPaid))
      yearInterest += interestPaid
      yearPrincipal += principalPaid
      balance = Math.max(0, balance - principalPaid)
    }

    rows.push({
      year,
      principalPaid: yearPrincipal,
      interestPaid: yearInterest,
      remainingBalance: balance,
    })
  }

  return rows
}
