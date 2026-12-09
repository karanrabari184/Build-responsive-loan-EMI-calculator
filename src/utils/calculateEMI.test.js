import { describe, expect, it } from 'vitest';
import {
  LIMITS,
  calculateEMI,
  formatINR,
  validateEmiInputs,
} from './calculateEMI';

describe('calculateEMI', () => {
  it('calculates EMI, total interest, and total payment for a standard loan', () => {
    const result = calculateEMI({
      principal: 500000,
      annualRate: 8.5,
      totalMonths: 60,
    });

    expect(result).not.toBeNull();
    expect(result.monthlyEmi).toBeCloseTo(10258.27, 2);
    expect(result.totalInterest).toBeCloseTo(115495.94, 2);
    expect(result.totalPayment).toBeCloseTo(615495.94, 2);
    expect(result.principal + result.totalInterest).toBeCloseTo(
      result.totalPayment,
      6
    );
  });

  it('calculates EMI accurately for a 10L loan over 120 months at 9%', () => {
    const result = calculateEMI({
      principal: 1000000,
      annualRate: 9,
      totalMonths: 120,
    });

    expect(result).not.toBeNull();
    expect(result.monthlyEmi).toBeCloseTo(12667.58, 2);
    expect(result.totalInterest).toBeCloseTo(520109.29, 2);
    expect(result.totalPayment).toBeCloseTo(1520109.29, 2);
  });

  it('handles zero-interest loans without division by zero', () => {
    const result = calculateEMI({
      principal: 240000,
      annualRate: 0,
      totalMonths: 24,
    });

    expect(result).toEqual({
      monthlyEmi: 10000,
      totalInterest: 0,
      totalPayment: 240000,
      principal: 240000,
      totalMonths: 24,
    });
  });

  it('returns null for invalid or out-of-bounds inputs', () => {
    expect(
      calculateEMI({ principal: 0, annualRate: 8.5, totalMonths: 12 })
    ).toBeNull();
    expect(
      calculateEMI({ principal: 500000, annualRate: -1, totalMonths: 12 })
    ).toBeNull();
    expect(
      calculateEMI({ principal: 500000, annualRate: 8.5, totalMonths: 0 })
    ).toBeNull();
    expect(
      calculateEMI({ principal: 500000, annualRate: 8.5, totalMonths: 12.5 })
    ).toBeNull();
    expect(
      calculateEMI({
        principal: LIMITS.MAX_LOAN_AMOUNT + 1,
        annualRate: 8.5,
        totalMonths: 12,
      })
    ).toBeNull();
  });
});

describe('validateEmiInputs', () => {
  it('accepts valid decimal loan amounts, rates, and whole-month years', () => {
    const validation = validateEmiInputs({
      loanAmount: '350000.50',
      interestRate: '8.75',
      tenure: '1.5',
      tenureUnit: 'years',
    });

    expect(validation.isValid).toBe(true);
    expect(validation.errors).toEqual({});
    expect(validation.parsed).toEqual({
      principal: 350000.5,
      annualRate: 8.75,
      totalMonths: 18,
    });
  });

  it('produces identical parsed months for 5 years and 60 months', () => {
    const yearsResult = validateEmiInputs({
      loanAmount: '500000',
      interestRate: '8.5',
      tenure: '5',
      tenureUnit: 'years',
    });
    const monthsResult = validateEmiInputs({
      loanAmount: '500000',
      interestRate: '8.5',
      tenure: '60',
      tenureUnit: 'months',
    });

    expect(yearsResult.isValid).toBe(true);
    expect(monthsResult.isValid).toBe(true);
    expect(yearsResult.parsed).toEqual(monthsResult.parsed);
    expect(calculateEMI(yearsResult.parsed)).toEqual(
      calculateEMI(monthsResult.parsed)
    );
  });

  it('rejects empty inputs', () => {
    const validation = validateEmiInputs({
      loanAmount: '',
      interestRate: '',
      tenure: '',
      tenureUnit: 'years',
    });

    expect(validation.isValid).toBe(false);
    expect(validation.parsed).toBeNull();
    expect(validation.errors.loanAmount).toBeTruthy();
    expect(validation.errors.interestRate).toBeTruthy();
    expect(validation.errors.tenure).toBeTruthy();
  });

  it('rejects zero loan amount, negative interest rate, and non-positive tenure', () => {
    const validation = validateEmiInputs({
      loanAmount: '0',
      interestRate: '-2',
      tenure: '-6',
      tenureUnit: 'months',
    });

    expect(validation.isValid).toBe(false);
    expect(validation.errors.loanAmount).toBe(
      'Loan amount must be greater than zero.'
    );
    expect(validation.errors.interestRate).toBe(
      'Interest rate cannot be negative.'
    );
    expect(validation.errors.tenure).toBe(
      'Loan tenure must be greater than zero.'
    );
  });

  it('rejects fractional tenure that does not convert to whole months', () => {
    const fractionalYears = validateEmiInputs({
      loanAmount: '500000',
      interestRate: '8.5',
      tenure: '1.2',
      tenureUnit: 'years',
    });
    const fractionalMonths = validateEmiInputs({
      loanAmount: '500000',
      interestRate: '8.5',
      tenure: '12.5',
      tenureUnit: 'months',
    });

    expect(fractionalYears.isValid).toBe(false);
    expect(fractionalYears.errors.tenure).toContain('whole months');
    expect(fractionalMonths.isValid).toBe(false);
    expect(fractionalMonths.errors.tenure).toContain('whole number of months');
  });

  it('enforces maximum limits', () => {
    const validation = validateEmiInputs({
      loanAmount: String(LIMITS.MAX_LOAN_AMOUNT + 1),
      interestRate: String(LIMITS.MAX_INTEREST_RATE + 1),
      tenure: String(LIMITS.MAX_TENURE_MONTHS + 1),
      tenureUnit: 'months',
    });

    expect(validation.isValid).toBe(false);
    expect(validation.errors.loanAmount).toContain('cannot exceed');
    expect(validation.errors.interestRate).toContain('cannot exceed');
    expect(validation.errors.tenure).toContain('cannot exceed');
  });
});

describe('formatINR', () => {
  it('formats numbers using Indian currency grouping with 2 decimal places', () => {
    expect(formatINR(10000)).toBe('₹10,000.00');
    expect(formatINR(500000)).toBe('₹5,00,000.00');
    expect(formatINR(10258.27)).toBe('₹10,258.27');
  });

  it('never displays invalid values as ₹0', () => {
    expect(formatINR(NaN)).toBe('—');
    expect(formatINR(Infinity)).toBe('—');
    expect(formatINR(-Infinity)).toBe('—');
    expect(formatINR(undefined)).toBe('—');
  });
});
