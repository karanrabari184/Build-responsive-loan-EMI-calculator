function EmiForm({
  values,
  errors,
  isResetDisabled,
  onChange,
  onTenureUnitChange,
  onCalculate,
  onReset,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onCalculate();
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <h2 className="card-title">Loan Details</h2>

      <div className="field-group">
        <label htmlFor="loanAmount" className="field-label">
          Loan Amount
        </label>
        <div className={`input-wrapper ${errors.loanAmount ? 'has-error' : ''}`}>
          <span className="input-affix" aria-hidden="true">
            ₹
          </span>
          <input
            id="loanAmount"
            name="loanAmount"
            type="number"
            inputMode="decimal"
            min="1"
            step="any"
            placeholder="e.g. 500000"
            value={values.loanAmount}
            onChange={onChange}
            aria-invalid={Boolean(errors.loanAmount)}
            aria-describedby={errors.loanAmount ? 'loanAmount-error' : undefined}
          />
        </div>
        {errors.loanAmount && (
          <p id="loanAmount-error" className="error-text" role="alert">
            {errors.loanAmount}
          </p>
        )}
      </div>

      <div className="field-group">
        <label htmlFor="interestRate" className="field-label">
          Annual Interest Rate
        </label>
        <div className={`input-wrapper ${errors.interestRate ? 'has-error' : ''}`}>
          <input
            id="interestRate"
            name="interestRate"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="e.g. 8.5"
            value={values.interestRate}
            onChange={onChange}
            aria-invalid={Boolean(errors.interestRate)}
            aria-describedby={errors.interestRate ? 'interestRate-error' : undefined}
          />
          <span className="input-affix" aria-hidden="true">
            %
          </span>
        </div>
        {errors.interestRate && (
          <p id="interestRate-error" className="error-text" role="alert">
            {errors.interestRate}
          </p>
        )}
      </div>

      <div className="field-group">
        <label htmlFor="tenure" className="field-label">
          Loan Tenure
        </label>
        <div className="tenure-row">
          <div className={`input-wrapper ${errors.tenure ? 'has-error' : ''}`}>
            <input
              id="tenure"
              name="tenure"
              type="number"
              inputMode="decimal"
              min="1"
              step={values.tenureUnit === 'years' ? '0.5' : '1'}
              placeholder={values.tenureUnit === 'years' ? 'e.g. 5' : 'e.g. 60'}
              value={values.tenure}
              onChange={onChange}
              aria-invalid={Boolean(errors.tenure)}
              aria-describedby={
                errors.tenure ? 'tenure-hint tenure-error' : 'tenure-hint'
              }
            />
          </div>

          <div className="unit-toggle" role="group" aria-label="Tenure unit">
            <button
              type="button"
              className={`unit-btn ${values.tenureUnit === 'years' ? 'active' : ''}`}
              onClick={() => onTenureUnitChange('years')}
              aria-pressed={values.tenureUnit === 'years'}
            >
              Years
            </button>
            <button
              type="button"
              className={`unit-btn ${values.tenureUnit === 'months' ? 'active' : ''}`}
              onClick={() => onTenureUnitChange('months')}
              aria-pressed={values.tenureUnit === 'months'}
            >
              Months
            </button>
          </div>
        </div>
        <p id="tenure-hint" className="hint-text">
          Tenure must convert into whole months (e.g., 1.5 years = 18 months).
        </p>
        {errors.tenure && (
          <p id="tenure-error" className="error-text" role="alert">
            {errors.tenure}
          </p>
        )}
      </div>

      <div className="button-row">
        <button type="submit" className="btn btn-primary">
          Calculate EMI
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onReset}
          disabled={isResetDisabled}
        >
          Reset
        </button>
      </div>
    </form>
  );
}

export default EmiForm;
