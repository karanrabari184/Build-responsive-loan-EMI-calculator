# Loan EMI Calculator

A simple and responsive loan EMI calculator built with **React and Vite**. It helps users estimate their monthly instalments, total interest, and overall repayment amount based on their loan details.

## Preview

The calculator allows users to enter a loan amount, annual interest rate, and repayment tenure to get an instant EMI breakdown.

## Features

- Calculate monthly EMI using the standard reducing-balance method.
- View the total interest and total repayment amount.
- Choose loan tenure in years or months.
- Handle zero-interest loans correctly.
- Display amounts in Indian Rupees (`₹`) with proper number formatting.
- Validate inputs and show errors directly below the relevant fields.
- Visualize the principal and interest portions of the repayment.
- Responsive layout for desktop, tablet, and mobile screens.

## Built With

- **React** – UI and component management
- **Vite** – Development server and build tool
- **CSS3** – Styling and responsive layout
- **Vitest** – Unit testing

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed.

### Installation

Clone the repository and move into the project directory:

```bash
git clone <your-repository-url>
cd <project-directory>
npm install
```

### Run the application

```bash
npm run dev
```

Vite will display a local URL in the terminal. Open that URL in your browser to use the calculator.

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Run unit tests |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint checks |

## How EMI Is Calculated

The calculator uses the standard reducing-balance EMI formula:

\[
EMI = \frac{P \times R \times (1+R)^N}{(1+R)^N-1}
\]

Where:

- `P` – Principal loan amount
- `R` – Monthly interest rate (annual rate / 12 / 100)
- `N` – Total number of monthly instalments

For loans with a 0% interest rate, the EMI is calculated separately:

\[
EMI = \frac{P}{N}
\]

## Project Structure

```text
src/
├── components/
│   ├── EmiForm.jsx
│   └── EmiResult.jsx
├── utils/
│   ├── calculateEMI.js
│   └── calculateEMI.test.js
├── App.jsx
├── App.css
└── main.jsx
```

## Notes

The EMI and repayment figures are estimates based on the entered loan details. Actual instalments may vary depending on the lender's calculation and repayment terms.