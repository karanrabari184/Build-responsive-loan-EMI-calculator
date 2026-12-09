import { formatINR } from '../utils/calculateEMI';

function EmiResult({ result }) {
  if (!result) {
    return (
      <section className="card result-card result-empty" aria-live="polite">
        <h2 className="card-title">EMI Summary</h2>
        <p className="empty-message">
          Enter your loan amount, interest rate, and tenure, then click{' '}
          <strong>Calculate EMI</strong> to see your monthly repayment breakdown.
        </p>
      </section>
    );
  }

  const principalShare =
    result.totalPayment > 0 ? (result.principal / result.totalPayment) * 100 : 100;
  const interestShare = 100 - principalShare;

  return (
    <section className="card result-card" aria-live="polite">
      <h2 className="card-title">EMI Summary</h2>

      <div className="emi-highlight">
        <span className="emi-label">Monthly EMI</span>
        <strong className="emi-value">{formatINR(result.monthlyEmi)}</strong>
        <span className="emi-subtext">
          for {result.totalMonths} monthly {result.totalMonths === 1 ? 'instalment' : 'instalments'}
        </span>
      </div>

      <dl className="breakdown-list">
        <div className="breakdown-item">
          <dt>Principal Amount</dt>
          <dd>{formatINR(result.principal)}</dd>
        </div>
        <div className="breakdown-item">
          <dt>Total Interest Payable</dt>
          <dd>{formatINR(result.totalInterest)}</dd>
        </div>
        <div className="breakdown-item total-row">
          <dt>Total Amount Payable</dt>
          <dd>{formatINR(result.totalPayment)}</dd>
        </div>
      </dl>

      <div className="ratio-section" aria-label="Principal to interest breakdown">
        <div className="ratio-header">
          <span>Payment Breakdown</span>
        </div>
        <div className="ratio-bar" role="img" aria-label={`Principal ${principalShare.toFixed(1)}% and Interest ${interestShare.toFixed(1)}%`}>
          <div
            className="ratio-principal"
            style={{ width: `${principalShare.toFixed(1)}%` }}
          />
          {interestShare > 0 && (
            <div
              className="ratio-interest"
              style={{ width: `${interestShare.toFixed(1)}%` }}
            />
          )}
        </div>
        <div className="ratio-legend">
          <span>
            <i className="legend-dot principal-dot" aria-hidden="true" />
            Principal · {principalShare.toFixed(1)}%
          </span>
          <span>
            <i className="legend-dot interest-dot" aria-hidden="true" />
            Interest · {interestShare.toFixed(1)}%
          </span>
        </div>
      </div>
    </section>
  );
}

export default EmiResult;
