/**
 * RIZZK position-sizing math, ported faithfully from the Python original
 * (fuaadabdullah/rr-calculator, rizzk_core.py). Validation messages and
 * rules match the Dec 31, 2026 hardening fix. Unit tests in lib/rizzk.test.ts
 * pin outputs computed directly from the Python functions.
 */

export type PositionType = "Long" | "Short";
export type RiskMode = "% of Account" | "Fixed $ Amount";

export interface RiskRewardInput {
  positionType: PositionType;
  accountSize: number;
  riskMode: RiskMode;
  /** Percent (0-100) in "% of Account" mode, dollars in "Fixed $ Amount". */
  riskInput: number;
  entryPrice: number;
  stopLoss: number;
}

export interface RiskRewardResult {
  positionSize: number;
  positionSizeRounded: number;
  riskAmount: number;
  profit11: number;
  profit21: number;
  stopLossAmount: number;
}

export function calculateRiskReward(input: RiskRewardInput): RiskRewardResult {
  const { positionType, accountSize, riskMode, riskInput, entryPrice, stopLoss } =
    input;

  for (const [label, value] of [
    ["Account size", accountSize],
    ["Risk", riskInput],
    ["Entry price", entryPrice],
    ["Stop loss price", stopLoss],
  ] as const) {
    if (!Number.isFinite(value)) {
      throw new Error(`${label} must be a finite number.`);
    }
  }
  if (accountSize <= 0) {
    throw new Error("Account size must be greater than 0.");
  }
  if (entryPrice <= 0) {
    throw new Error("Entry price must be greater than 0.");
  }
  if (stopLoss <= 0) {
    throw new Error("Stop loss price must be greater than 0.");
  }
  if (entryPrice === stopLoss) {
    throw new Error("Entry price and stop loss cannot be the same.");
  }

  let riskAmount: number;
  if (riskMode === "% of Account") {
    if (riskInput <= 0 || riskInput > 100) {
      throw new Error("Risk percentage must be between 0 and 100.");
    }
    riskAmount = accountSize * (riskInput / 100);
  } else {
    if (riskInput <= 0) {
      throw new Error("Risk amount must be greater than 0.");
    }
    if (riskInput > accountSize) {
      throw new Error("Risk amount cannot exceed account size.");
    }
    riskAmount = riskInput;
  }

  let positionSize: number;
  let stopLossAmount: number;
  let profit11: number;
  let profit21: number;

  if (positionType === "Long") {
    if (entryPrice <= stopLoss) {
      throw new Error(
        "Entry price must be higher than stop loss for long positions."
      );
    }
    positionSize = riskAmount / (entryPrice - stopLoss);
    stopLossAmount = positionSize * (entryPrice - stopLoss);
    profit11 = entryPrice + (entryPrice - stopLoss);
    profit21 = entryPrice + 2 * (entryPrice - stopLoss);
  } else {
    if (entryPrice >= stopLoss) {
      throw new Error(
        "Entry price must be lower than stop loss for short positions."
      );
    }
    positionSize = riskAmount / (stopLoss - entryPrice);
    stopLossAmount = positionSize * (stopLoss - entryPrice);
    profit11 = entryPrice - (stopLoss - entryPrice);
    profit21 = entryPrice - 2 * (stopLoss - entryPrice);
    if (profit21 <= 0) {
      throw new Error(
        "Stop is too far for a short: the 2:1 target would be at or below $0. Tighten the stop or lower the entry."
      );
    }
  }

  if (positionSize > 1_000_000) {
    throw new Error(
      "Your stop is basically at entry. That's not a trade, that's a wish."
    );
  }

  return {
    positionSize,
    positionSizeRounded: Math.trunc(positionSize),
    riskAmount,
    profit11,
    profit21,
    stopLossAmount,
  };
}

export function calculatePercentageMoves(
  entryPrice: number,
  stopLoss: number,
  profit11: number,
  positionType: PositionType = "Long"
): { pctDropToStop: number; pctMoveTo11: number } {
  if (positionType === "Long") {
    return {
      pctDropToStop: ((entryPrice - stopLoss) / entryPrice) * 100,
      pctMoveTo11: ((profit11 - entryPrice) / entryPrice) * 100,
    };
  }
  return {
    pctDropToStop: ((stopLoss - entryPrice) / entryPrice) * 100,
    pctMoveTo11: ((entryPrice - profit11) / entryPrice) * 100,
  };
}

export function calculateRiskRewardRatio(
  entryPrice: number,
  stopLoss: number,
  profitTarget: number,
  positionType: PositionType = "Long"
): number {
  const risk =
    positionType === "Long" ? entryPrice - stopLoss : stopLoss - entryPrice;
  const reward =
    positionType === "Long" ? profitTarget - entryPrice : entryPrice - profitTarget;
  return risk !== 0 ? reward / risk : 0;
}
