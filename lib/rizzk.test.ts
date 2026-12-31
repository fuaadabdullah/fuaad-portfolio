import { describe, expect, it } from "vitest";
import {
  calculatePercentageMoves,
  calculateRiskReward,
  calculateRiskRewardRatio,
  type RiskRewardInput,
} from "./rizzk";

/**
 * Expected values computed directly from the Python original
 * (rr-calculator/rizzk_core.py) on Dec 31, 2026.
 */
const cases: Array<{
  input: RiskRewardInput;
  expected: [number, number, number, number, number, number];
  pct: [number, number];
}> = [
  {
    input: {
      positionType: "Long",
      accountSize: 10000,
      riskMode: "% of Account",
      riskInput: 1,
      entryPrice: 100,
      stopLoss: 95,
    },
    expected: [20.0, 20, 100.0, 105, 110, 100.0],
    pct: [5.0, 5.0],
  },
  {
    input: {
      positionType: "Short",
      accountSize: 10000,
      riskMode: "% of Account",
      riskInput: 1,
      entryPrice: 100,
      stopLoss: 105,
    },
    expected: [20.0, 20, 100.0, 95, 90, 100.0],
    pct: [5.0, 5.0],
  },
  {
    input: {
      positionType: "Long",
      accountSize: 25000,
      riskMode: "Fixed $ Amount",
      riskInput: 250,
      entryPrice: 50.25,
      stopLoss: 48.75,
    },
    expected: [166.666667, 166, 250, 51.75, 53.25, 250.0],
    pct: [2.985075, 2.985075],
  },
  {
    input: {
      positionType: "Short",
      accountSize: 5000,
      riskMode: "Fixed $ Amount",
      riskInput: 75,
      entryPrice: 20,
      stopLoss: 21.5,
    },
    expected: [50.0, 50, 75, 18.5, 17.0, 75.0],
    pct: [7.5, 7.5],
  },
  {
    input: {
      positionType: "Long",
      accountSize: 100000,
      riskMode: "% of Account",
      riskInput: 2.5,
      entryPrice: 333.33,
      stopLoss: 320,
    },
    expected: [187.546887, 187, 2500.0, 346.66, 359.99, 2500.0],
    pct: [3.99904, 3.99904],
  },
];

describe("calculateRiskReward (Python parity)", () => {
  it.each(cases)("matches rizzk_core.py for %#", ({ input, expected, pct }) => {
    const result = calculateRiskReward(input);
    expect(result.positionSize).toBeCloseTo(expected[0], 5);
    expect(result.positionSizeRounded).toBe(expected[1]);
    expect(result.riskAmount).toBeCloseTo(expected[2], 6);
    expect(result.profit11).toBeCloseTo(expected[3], 6);
    expect(result.profit21).toBeCloseTo(expected[4], 6);
    expect(result.stopLossAmount).toBeCloseTo(expected[5], 6);

    const moves = calculatePercentageMoves(
      input.entryPrice,
      input.stopLoss,
      result.profit11,
      input.positionType
    );
    expect(moves.pctDropToStop).toBeCloseTo(pct[0], 5);
    expect(moves.pctMoveTo11).toBeCloseTo(pct[1], 5);
    expect(
      calculateRiskRewardRatio(
        input.entryPrice,
        input.stopLoss,
        result.profit11,
        input.positionType
      )
    ).toBeCloseTo(1.0, 10);
    expect(
      calculateRiskRewardRatio(
        input.entryPrice,
        input.stopLoss,
        result.profit21,
        input.positionType
      )
    ).toBeCloseTo(2.0, 10);
  });
});

describe("validation (Dec 31 hardening rules)", () => {
  const base: RiskRewardInput = {
    positionType: "Long",
    accountSize: 10000,
    riskMode: "% of Account",
    riskInput: 1,
    entryPrice: 100,
    stopLoss: 95,
  };

  it.each([
    [{ accountSize: 0 }, "Account size must be greater than 0."],
    [{ entryPrice: 0 }, "Entry price must be greater than 0."],
    [{ stopLoss: 0 }, "Stop loss price must be greater than 0."],
    [{ stopLoss: 100 }, "Entry price and stop loss cannot be the same."],
    [{ riskInput: 0 }, "Risk percentage must be between 0 and 100."],
    [{ riskInput: 101 }, "Risk percentage must be between 0 and 100."],
    [
      { riskMode: "Fixed $ Amount" as const, riskInput: 0 },
      "Risk amount must be greater than 0.",
    ],
    [
      { riskMode: "Fixed $ Amount" as const, riskInput: 10001 },
      "Risk amount cannot exceed account size.",
    ],
    [
      { stopLoss: 105 },
      "Entry price must be higher than stop loss for long positions.",
    ],
    [
      { positionType: "Short" as const },
      "Entry price must be lower than stop loss for short positions.",
    ],
    [{ entryPrice: Number.POSITIVE_INFINITY }, "Entry price must be a finite number."],
    [
      { positionType: "Short" as const, entryPrice: 10, stopLoss: 30 },
      "Stop is too far for a short: the 2:1 target would be at or below $0. Tighten the stop or lower the entry.",
    ],
    [
      { stopLoss: 99.9999, riskInput: 100 },
      "Your stop is basically at entry. That's not a trade, that's a wish.",
    ],
  ])("rejects %o", (patch, message) => {
    expect(() => calculateRiskReward({ ...base, ...patch })).toThrow(message);
  });
});
