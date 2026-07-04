export type CalculatorInput = {
  currentCapital: number;
  monthlyInvestment: number;
  monthlyPassiveIncome: number;
  annualReturnPercent: number;
};

export type CalculatorResult = {
  requiredCapital: number;
  currentCapital: number;
  missingCapital: number;
  monthsToGoal: number | null;
};
