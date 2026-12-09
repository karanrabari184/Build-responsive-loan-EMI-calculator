import { useState } from 'react';
import EmiForm from './components/EmiForm';
import EmiResult from './components/EmiResult';
import { calculateEMI, validateEmiInputs } from './utils/calculateEMI';
import './App.css';

const DEFAULT_VALUES = {
  loanAmount: '500000',
  interestRate: '8.5',
  tenure: '5',
  tenureUnit: 'years',
};

const EMPTY_VALUES = {
  loanAmount: '',
  interestRate: '',
  tenure: '',
  tenureUnit: 'years',
};

function getInitialResult() {
  const { isValid, parsed } = validateEmiInputs(DEFAULT_VALUES);
  return isValid ? calculateEMI(parsed) : null;
}

function App() {
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(getInitialResult);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setResult(null);

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleTenureUnitChange(unit) {
    if (unit === values.tenureUnit) {
      return;
    }
    setValues((prev) => ({ ...prev, tenureUnit: unit }));
    setResult(null);
    if (errors.tenure) {
      setErrors((prev) => ({ ...prev, tenure: '' }));
    }
  }

  function handleCalculate() {
    const { isValid, errors: validationErrors, parsed } = validateEmiInputs(values);

    if (!isValid) {
      setErrors(validationErrors);
      setResult(null);
      return;
    }

    const calculated = calculateEMI(parsed);
    if (!calculated) {
      setErrors({
        interestRate: 'Entered values are too large to calculate a valid EMI.',
      });
      setResult(null);
      return;
    }

    setErrors({});
    setResult(calculated);
  }

  function handleReset() {
    setValues(EMPTY_VALUES);
    setErrors({});
    setResult(null);
  }

  const isResetDisabled =
    !values.loanAmount &&
    !values.interestRate &&
    !values.tenure &&
    !result &&
    Object.keys(errors).length === 0;

  return (
    <div className="page">
      <header className="page-header">
        <h1>Loan EMI Calculator</h1>
        <p className="page-subtitle">
          Estimate your monthly loan instalment, total interest, and total repayment.
        </p>
      </header>

      <main className="calculator-grid">
        <EmiForm
          values={values}
          errors={errors}
          isResetDisabled={isResetDisabled}
          onChange={handleChange}
          onTenureUnitChange={handleTenureUnitChange}
          onCalculate={handleCalculate}
          onReset={handleReset}
        />

        <EmiResult result={result} />
      </main>

      <section className="card info-card">
        <h2>How EMI Works</h2>
        <p>
          An <strong>Equated Monthly Instalment (EMI)</strong> is the fixed amount you pay
          each month toward repaying a loan. Every payment covers both a portion of the
          principal and the interest accrued for that month.
        </p>
        <div className="formula-box" aria-label="EMI Formula">
          <code>EMI = P × R × (1 + R)^N / ((1 + R)^N − 1)</code>
        </div>
        <ul className="formula-legend">
          <li>
            <strong>P</strong> — Principal loan amount
          </li>
          <li>
            <strong>R</strong> — Monthly interest rate (Annual Rate / 12 / 100)
          </li>
          <li>
            <strong>N</strong> — Total number of monthly instalments
          </li>
        </ul>
        <p className="info-note">
          If the annual interest rate is <strong>0%</strong>, the EMI is simply the
          principal divided equally across all monthly instalments (<code>P / N</code>).
        </p>
      </section>
    </div>
  );
}

export default App;
