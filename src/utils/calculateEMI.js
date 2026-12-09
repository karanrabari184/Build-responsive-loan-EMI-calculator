export const LIMITS = {
  MAX_LOAN_AMOUNT: 1_000_000_000, // ₹100 Crore
  MAX_INTEREST_RATE: 100, // 100% per annum
  MAX_TENURE_MONTHS: 600, // 50 years
};

export function validateEmiInputs({ loanAmount, interestRate, tenure, tenureUnit }) {
  const errors = {};

  const trimmedAmount = String(loanAmount ?? '').trim();
  const trimmedRate = String(interestRate ?? '').trim();
  const trimmedTenure = String(tenure ?? '').trim();

  const principal = Number(trimmedAmount);
  if (trimmedAmount === '') {
    errors.loanAmount = 'Please enter a loan amount.';
  } else if (!Number.isFinite(principal) || principal <= 0) {
    errors.loanAmount = 'Loan amount must be greater than zero.';
  } else if (principal > LIMITS.MAX_LOAN_AMOUNT) {
    errors.loanAmount = 'Loan amount cannot exceed ₹100,00,00,000.';
  }

  const annualRate = Number(trimmedRate);
  if (trimmedRate === '') {
    errors.interestRate = 'Please enter an annual interest rate.';
  } else if (!Number.isFinite(annualRate) || annualRate < 0) {
    errors.interestRate = 'Interest rate cannot be negative.';
  } else if (annualRate > LIMITS.MAX_INTEREST_RATE) {
    errors.interestRate = 'Interest rate cannot exceed 100% per annum.';
  }

  const tenureValue = Number(trimmedTenure);
  const totalMonths = tenureUnit === 'years' ? tenureValue * 12 : tenureValue;

  if (trimmedTenure === '') {
    errors.tenure = 'Please enter a loan tenure.';
  } else if (!Number.isFinite(tenureValue) || tenureValue <= 0) {
    errors.tenure = 'Loan tenure must be greater than zero.';
  } else if (tenureUnit === 'months' && !Number.isInteger(tenureValue)) {
    errors.tenure = 'Please enter a whole number of months.';
  } else if (tenureUnit === 'years' && !Number.isInteger(totalMonths)) {
    errors.tenure = 'Tenure in years must convert to whole months (e.g. 1, 1.5, 2.5).';
  } else if (totalMonths < 1) {
    errors.tenure = 'Tenure must be at least 1 month.';
  } else if (totalMonths > LIMITS.MAX_TENURE_MONTHS) {
    errors.tenure = 'Loan tenure cannot exceed 50 years (600 months).';
  }

  const isValid = Object.keys(errors).length === 0;

  return {
    isValid,
    errors,
    parsed: isValid
      ? {
          principal,
          annualRate,
          totalMonths,
        }
      : null,
  };
}

export function calculateEMI({ principal, annualRate, totalMonths }) {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(totalMonths) ||
    !Number.isInteger(totalMonths) ||
    principal <= 0 ||
    principal > LIMITS.MAX_LOAN_AMOUNT ||
    annualRate < 0 ||
    annualRate > LIMITS.MAX_INTEREST_RATE ||
    totalMonths < 1 ||
    totalMonths > LIMITS.MAX_TENURE_MONTHS
  ) {
    return null;
  }

  if (annualRate === 0) {
    const monthlyEmi = principal / totalMonths;
    return {
      monthlyEmi,
      totalInterest: 0,
      totalPayment: principal,
      principal,
      totalMonths,
    };
  }

  const monthlyRate = annualRate / 12 / 100;
  const growthFactor = Math.pow(1 + monthlyRate, totalMonths);

  if (!Number.isFinite(growthFactor) || growthFactor <= 1) {
    return null;
  }

  const monthlyEmi = (principal * monthlyRate * growthFactor) / (growthFactor - 1);
  const totalPayment = monthlyEmi * totalMonths;
  const totalInterest = totalPayment - principal;

  if (
    !Number.isFinite(monthlyEmi) ||
    !Number.isFinite(totalPayment) ||
    !Number.isFinite(totalInterest)
  ) {
    return null;
  }

  return {
    monthlyEmi,
    totalInterest,
    totalPayment,
    principal,
    totalMonths,
  };
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatINR(amount) {
  if (!Number.isFinite(amount)) {
    return '—';
  }
  return inrFormatter.format(amount);
}
