import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { site } from '../data/siteData.js'
import { buildAmortizationSchedule, calculateEMI } from '../utils/emi.js'
import { formatINR, formatINRCompact } from '../utils/formatINR.js'
import { whatsappLink } from '../utils/whatsapp.js'
import EmiChart from './EmiChart.jsx'

const limits = {
  amount: { min: 100000, max: 30000000, step: 50000, fallback: 4500000 },
  rate: { min: 0, max: 20, step: 0.1, fallback: 8.5 },
  tenure: { min: 1, max: 30, step: 1, fallback: 20 },
}

const presets = [
  { label: '₹25L', amount: 2500000 },
  { label: '₹50L', amount: 5000000 },
  { label: '₹75L', amount: 7500000 },
  { label: '₹1 Cr', amount: 10000000 },
]

const clamp = (value, config) => Math.min(config.max, Math.max(config.min, value))

function Control({ id, label, config, value, numericValue, onInput, onCommit }) {
  return (
    <div className="emi-control">
      <div className="emi-control__head">
        <label htmlFor={id}>{label}</label>
        <span className="emi-control__hint">
          {id === 'amount' ? formatINRCompact(numericValue) : ''}
          {id === 'rate' ? `${value}% p.a.` : id === 'tenure' ? `${value} years` : ''}
        </span>
      </div>

      <div className="emi-control__row">
        <div className="emi-control__number">
          {id === 'amount' && <span className="emi-control__prefix">₹</span>}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            min={config.min}
            max={config.max}
            step={config.step}
            value={value}
            onChange={(event) => onInput(event.target.value)}
            onBlur={() => onCommit()}
            aria-label={label}
          />
          {id === 'rate' && <span className="emi-control__suffix">%</span>}
          {id === 'tenure' && <span className="emi-control__suffix">yrs</span>}
        </div>

        <input
          className="emi-control__range"
          type="range"
          min={config.min}
          max={config.max}
          step={config.step}
          value={numericValue}
          onChange={(event) => onInput(event.target.value)}
          aria-label={`${label} slider`}
        />
      </div>
    </div>
  )
}

export default function EmiCalculator() {
  const location = useLocation()
  const [showSchedule, setShowSchedule] = useState(false)
  const [values, setValues] = useState({
    amount: String(limits.amount.fallback),
    rate: String(limits.rate.fallback),
    tenure: String(limits.tenure.fallback),
  })

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const rawAmount = Number(params.get('amount'))
    if (Number.isFinite(rawAmount) && rawAmount >= limits.amount.min) {
      setValues((prev) => ({
        ...prev,
        amount: String(clamp(rawAmount, limits.amount)),
      }))
    }
  }, [location.search])

  const current = (field) => {
    const config = limits[field]
    const raw = values[field]
    const parsed = Number(raw)
    if (raw === '' || !Number.isFinite(parsed)) return config.fallback
    return clamp(parsed, config)
  }

  const amount = current('amount')
  const rate = current('rate')
  const tenure = current('tenure')

  const result = useMemo(
    () => calculateEMI(amount, rate, tenure),
    [amount, rate, tenure],
  )

  const schedule = useMemo(
    () => (showSchedule ? buildAmortizationSchedule(amount, rate, tenure) : []),
    [showSchedule, amount, rate, tenure],
  )

  const setRaw = (field, raw) => setValues((previous) => ({ ...previous, [field]: raw }))
  const commit = (field) =>
    setValues((previous) => ({ ...previous, [field]: String(clamp(Number(current(field)), limits[field])) }))

  const message = [
    `Hi ${site.name}! I would like to enquire about a home loan.`,
    '',
    `Loan amount: ${formatINR(amount)}`,
    `Interest rate: ${rate}% p.a.`,
    `Tenure: ${tenure} years`,
    `Estimated monthly EMI: ${formatINR(result.emi)}`,
    `Total interest: ${formatINR(result.totalInterest)}`,
    `Total payment: ${formatINR(result.totalPayment)}`,
    '',
    'Please share the bank options and eligibility details.',
  ].join('\n')

  const whatsapp = whatsappLink(message)

  return (
    <section className="section emi-section" id="emi-calculator">
      <div className="container">
        <div className="section-heading section-heading--row">
          <div>
            <p className="eyebrow">Plan your budget</p>
            <h2 className="section-title">Home Loan EMI Calculator</h2>
            <p className="section-sub">
              Adjust loan amount, interest rate, and tenure to estimate your monthly payment and
              long-term interest split before shortlisting a home.
            </p>
          </div>

          <div className="emi-presets" role="group" aria-label="Quick loan amount presets">
            {presets.map((preset) => (
              <button
                key={preset.amount}
                type="button"
                className={`emi-preset${amount === preset.amount ? ' is-active' : ''}`}
                onClick={() => setRaw('amount', String(preset.amount))}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="emi-card">
          <div className="emi-card__controls">
            <Control
              id="amount"
              label="Loan amount"
              config={limits.amount}
              value={values.amount}
              numericValue={amount}
              onInput={(raw) => setRaw('amount', raw)}
              onCommit={() => commit('amount')}
            />
            <Control
              id="rate"
              label="Interest rate (per year)"
              config={limits.rate}
              value={values.rate}
              numericValue={rate}
              onInput={(raw) => setRaw('rate', raw)}
              onCommit={() => commit('rate')}
            />
            <Control
              id="tenure"
              label="Tenure"
              config={limits.tenure}
              value={values.tenure}
              numericValue={tenure}
              onInput={(raw) => setRaw('tenure', raw)}
              onCommit={() => commit('tenure')}
            />

            <p className="emi-card__tip">
              Tip: Even a 0.5% drop in interest rate or a 2-year tenure adjustment can noticeably
              reshape your total interest outgo.
            </p>
          </div>

          <div className="emi-card__results">
            <div className="emi-results">
              <div className="emi-result emi-result--featured">
                <span>Estimated Monthly EMI</span>
                <strong>{formatINR(result.emi)}</strong>
              </div>
              <div className="emi-result">
                <span>Total interest</span>
                <strong>{formatINR(result.totalInterest)}</strong>
              </div>
              <div className="emi-result">
                <span>Total payable</span>
                <strong>{formatINR(result.totalPayment)}</strong>
              </div>
            </div>

            <div className="emi-card__chart">
              <h3>Principal vs. Interest Breakdown</h3>
              <EmiChart
                principal={result.principal}
                interest={result.totalInterest}
                total={result.totalPayment}
              />
            </div>

            <div className="emi-card__actions">
              {whatsapp && (
                <a className="btn btn--whatsapp" href={whatsapp} target="_blank" rel="noreferrer noopener">
                  Enquire on WhatsApp
                </a>
              )}
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => setShowSchedule((prev) => !prev)}
                aria-expanded={showSchedule}
              >
                {showSchedule ? 'Hide yearly schedule' : 'View yearly schedule'}
              </button>
            </div>

            <p className="emi-card__note">
              This calculation is an estimate. Sanctioned interest rates, processing fees, and terms
              depend on your lender and credit profile.
            </p>
          </div>
        </div>

        {showSchedule && (
          <div className="emi-schedule">
            <div className="emi-schedule__head">
              <h3>Year-by-Year Repayment Schedule</h3>
              <span>{tenure} years • {formatINR(result.emi)}/month</span>
            </div>
            <div className="emi-schedule__table-wrap">
              <table className="emi-schedule__table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Principal Paid</th>
                    <th>Interest Paid</th>
                    <th>Closing Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((row) => (
                    <tr key={row.year}>
                      <td>Year {row.year}</td>
                      <td>{formatINR(row.principalPaid)}</td>
                      <td>{formatINR(row.interestPaid)}</td>
                      <td>{formatINR(row.remainingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
