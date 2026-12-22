import { formatINR } from '../utils/formatINR.js'

const RADIUS = 56
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function EmiChart({ principal, interest, total }) {
  const principalPercent = total > 0 ? (principal / total) * 100 : 0
  const interestPercent = total > 0 ? 100 - principalPercent : 0
  const principalLength = (principalPercent / 100) * CIRCUMFERENCE

  return (
    <div className="emi-chart">
      <svg
        viewBox="0 0 140 140"
        className="emi-chart__donut"
        role="img"
        aria-label={`Principal ${principalPercent.toFixed(0)} percent and interest ${interestPercent.toFixed(0)} percent of total payment`}
      >
        <circle cx="70" cy="70" r={RADIUS} fill="none" stroke="#e9edf2" strokeWidth="16" />
        {total > 0 && (
          <>
            <circle
              cx="70"
              cy="70"
              r={RADIUS}
              fill="none"
              stroke="#0B2545"
              strokeWidth="16"
              transform="rotate(-90 70 70)"
            />
            <circle
              cx="70"
              cy="70"
              r={RADIUS}
              fill="none"
              stroke="#C9A227"
              strokeWidth="16"
              strokeDasharray={`${principalLength} ${CIRCUMFERENCE - principalLength}`}
              transform="rotate(-90 70 70)"
            />
          </>
        )}
        <text x="70" y="66" textAnchor="middle" className="emi-chart__value">
          {principalPercent.toFixed(0)}%
        </text>
        <text x="70" y="84" textAnchor="middle" className="emi-chart__label">
          principal
        </text>
      </svg>

      <ul className="emi-chart__legend">
        <li>
          <span className="legend-dot legend-dot--gold" />
          <div>
            <span>Principal</span>
            <strong>{formatINR(principal)}</strong>
          </div>
        </li>
        <li>
          <span className="legend-dot legend-dot--navy" />
          <div>
            <span>Total interest</span>
            <strong>{formatINR(interest)}</strong>
          </div>
        </li>
      </ul>
    </div>
  )
}
