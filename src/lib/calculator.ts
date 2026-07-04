import type { CalculatorInput, CalculatorResult } from "@/types/calculator";

const CAPITAL_MULTIPLIER = 150;

export function calculateCapital(input: CalculatorInput): CalculatorResult {
  const currentCapital = Math.max(input.currentCapital, 0);
  const monthlyInvestment = Math.max(input.monthlyInvestment, 0);
  const requiredCapital = Math.max(input.monthlyPassiveIncome, 0) * CAPITAL_MULTIPLIER;
  const missingCapital = Math.max(requiredCapital - currentCapital, 0);

  return {
    requiredCapital,
    currentCapital,
    missingCapital,
    monthsToGoal: calculateMonthsToGoal({
      currentCapital,
      monthlyInvestment,
      requiredCapital,
      annualReturnPercent: input.annualReturnPercent,
    }),
  };
}

function calculateMonthsToGoal({
  currentCapital,
  monthlyInvestment,
  requiredCapital,
  annualReturnPercent,
}: {
  currentCapital: number;
  monthlyInvestment: number;
  requiredCapital: number;
  annualReturnPercent: number;
}) {
  if (currentCapital >= requiredCapital) {
    return 0;
  }

  if (monthlyInvestment <= 0) {
    return null;
  }

  const monthlyReturn = Math.max(annualReturnPercent, 0) / 100 / 12;

  if (monthlyReturn === 0) {
    return Math.ceil((requiredCapital - currentCapital) / monthlyInvestment);
  }

  const months =
    Math.log(
      (requiredCapital * monthlyReturn + monthlyInvestment) /
        (currentCapital * monthlyReturn + monthlyInvestment),
    ) / Math.log(1 + monthlyReturn);

  return Math.ceil(months);
}
