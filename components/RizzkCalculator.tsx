"use client";

import { useMemo, useState, type JSX } from "react";
import {
  calculatePercentageMoves,
  calculateRiskReward,
  calculateRiskRewardRatio,
  type PositionType,
  type RiskMode,
  type RiskRewardResult,
} from "@/lib/rizzk";

interface HistoryEntry {
  positionType: PositionType;
  accountSize: number;
  riskMode: RiskMode;
  riskInput: number;
  entryPrice: number;
  stopLoss: number;
  result: RiskRewardResult;
}

const money = (value: number): string =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const inputClass =
  "w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-ink)] px-3.5 py-2.5 text-[var(--color-sand)] transition-shadow focus:border-[var(--color-accent)] focus:outline-none focus:ring-[3px] focus:ring-[#c5f58b2e]";
const labelClass = "block font-medium mb-1";

function Metric({
  label,
  value,
  caption,
}: {
  label: string;
  value: string;
  caption?: string;
}): JSX.Element {
  return (
    <div className="surface p-4">
      <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">{label}</p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
      {caption !== undefined && (
        <p className="mt-1 text-sm text-[var(--color-muted)]">{caption}</p>
      )}
    </div>
  );
}

export default function RizzkCalculator(): JSX.Element {
  const [positionType, setPositionType] = useState<PositionType>("Long");
  const [riskMode, setRiskMode] = useState<RiskMode>("% of Account");
  const [accountSize, setAccountSize] = useState("10000");
  const [riskInput, setRiskInput] = useState("1");
  const [entryPrice, setEntryPrice] = useState("100");
  const [stopLoss, setStopLoss] = useState("95");
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const parsed = {
    accountSize: Number(accountSize),
    riskInput: Number(riskInput),
    entryPrice: Number(entryPrice),
    stopLoss: Number(stopLoss),
  };

  const outcome = useMemo((): { result: RiskRewardResult } | { error: string } => {
    try {
      return {
        result: calculateRiskReward({
          positionType,
          riskMode,
          ...parsed,
        }),
      };
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : "Check your inputs.",
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [positionType, riskMode, accountSize, riskInput, entryPrice, stopLoss]);

  const result = "result" in outcome ? outcome.result : null;
  const moves =
    result !== null
      ? calculatePercentageMoves(
          parsed.entryPrice,
          parsed.stopLoss,
          result.profit11,
          positionType
        )
      : null;
  const rr =
    result !== null
      ? calculateRiskRewardRatio(
          parsed.entryPrice,
          parsed.stopLoss,
          result.profit11,
          positionType
        )
      : null;

  const bars =
    result !== null
      ? [
          { label: "Risk", amount: result.riskAmount },
          {
            label: "1:1 Profit",
            amount:
              Math.abs(result.profit11 - parsed.entryPrice) *
              result.positionSize,
          },
          {
            label: "2:1 Profit",
            amount:
              Math.abs(result.profit21 - parsed.entryPrice) *
              result.positionSize,
          },
        ]
      : [];
  const maxBar = Math.max(...bars.map((bar) => bar.amount), 1);

  const saveToHistory = (): void => {
    if (result === null) return;
    setHistory((prev) =>
      [
        {
          positionType,
          riskMode,
          ...parsed,
          result,
        },
        ...prev,
      ].slice(0, 5)
    );
  };

  const downloadCsv = (): void => {
    if (result === null) return;
    const rows: Array<[string, string]> = [
      ["Theoretical Position Size", `${result.positionSize.toFixed(2)} shares`],
      ["Rounded Position Size", `${result.positionSizeRounded} shares`],
      ["Risk Amount", money(result.riskAmount)],
      ["Stop Loss Impact", money(result.stopLossAmount)],
      ["Profit 1:1", money(result.profit11)],
      ["Profit 2:1", money(result.profit21)],
    ];
    const csv = ["Metric,Value", ...rows.map(([m, v]) => `${m},"${v}"`)].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "rizzk_results.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
      <form
        aria-label="RIZZK position sizing inputs"
        onSubmit={(event) => {
          event.preventDefault();
          saveToHistory();
        }}
      >
        <div className="mb-4">
          <label htmlFor="rizzk-position-type" className={labelClass}>
            Position Type
          </label>
          <select
            id="rizzk-position-type"
            className={inputClass}
            value={positionType}
            onChange={(event) =>
              setPositionType(event.target.value as PositionType)
            }
          >
            <option value="Long">Long</option>
            <option value="Short">Short</option>
          </select>
        </div>

        <fieldset className="mb-4">
          <legend className={labelClass}>Risk Mode</legend>
          <div className="flex gap-6">
            {(["% of Account", "Fixed $ Amount"] as RiskMode[]).map((mode) => (
              <label key={mode} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="rizzk-risk-mode"
                  value={mode}
                  checked={riskMode === mode}
                  onChange={() => {
                    setRiskMode(mode);
                    setRiskInput(mode === "% of Account" ? "1" : "100");
                  }}
                />
                {mode}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="rizzk-account-size" className={labelClass}>
              Account Size ($)
            </label>
            <input
              id="rizzk-account-size"
              className={inputClass}
              type="number"
              inputMode="decimal"
              min="0"
              step="100"
              value={accountSize}
              onChange={(event) => setAccountSize(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="rizzk-risk-input" className={labelClass}>
              {riskMode === "% of Account"
                ? "Risk Percentage (%)"
                : "Risk Amount ($)"}
            </label>
            <input
              id="rizzk-risk-input"
              className={inputClass}
              type="number"
              inputMode="decimal"
              min="0"
              step={riskMode === "% of Account" ? "0.1" : "10"}
              value={riskInput}
              onChange={(event) => setRiskInput(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="rizzk-entry-price" className={labelClass}>
              Entry Price ($)
            </label>
            <input
              id="rizzk-entry-price"
              className={inputClass}
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              value={entryPrice}
              onChange={(event) => setEntryPrice(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="rizzk-stop-loss" className={labelClass}>
              Stop Loss Price ($)
            </label>
            <input
              id="rizzk-stop-loss"
              className={inputClass}
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              value={stopLoss}
              onChange={(event) => setStopLoss(event.target.value)}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="submit" className="button button-primary" disabled={result === null}>
            Save calculation
          </button>
          <button
            type="button"
            className="button button-secondary"
            onClick={downloadCsv}
            disabled={result === null}
          >
            Download results as CSV
          </button>
        </div>
        <p className="mt-3 text-sm text-[var(--color-muted)]">
          Results update as you type. Saving keeps the last five calculations
          on this page only.
        </p>
      </form>

      <section aria-label="RIZZK results" aria-live="polite">
        {"error" in outcome ? (
          <p
            role="alert"
            className="surface border-l-4 border-l-red-400 p-4 font-medium"
          >
            {outcome.error}
          </p>
        ) : (
          result !== null &&
          moves !== null &&
          rr !== null && (
            <>
              <h2 className="section-title-sm">Key metrics</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <Metric
                  label="Position Size"
                  value={`${result.positionSizeRounded} shares`}
                  caption={`Theoretical: ${result.positionSize.toFixed(2)} shares`}
                />
                <Metric label="Dollar Risk" value={money(result.riskAmount)} />
                <Metric label="1:1 Target" value={money(result.profit11)} />
                <Metric label="2:1 Target" value={money(result.profit21)} />
                <Metric label="R:R Multiple" value={`${rr.toFixed(1)}:1`} />
              </div>
              <p className="mt-3 text-sm text-[var(--color-muted)]">
                Position size rounded to whole shares (most brokers don&apos;t
                accept fractional shares).
              </p>
              {result.positionSizeRounded === 0 && (
                <p role="alert" className="surface mt-3 border-l-4 border-l-amber-400 p-4 font-medium">
                  That risk budget buys less than one whole share, so the
                  rounded position is 0 shares and the dollar risk above is
                  theoretical only. Increase the risk amount or widen the
                  account to trade this setup.
                </p>
              )}

              <h2 className="section-title-sm mt-10">Percentage moves</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Metric
                  label="% Move to Stop"
                  value={`${moves.pctDropToStop.toFixed(2)}%`}
                />
                <Metric
                  label="% Move to 1:1 Target"
                  value={`${moves.pctMoveTo11.toFixed(2)}%`}
                />
              </div>

              <h2 className="section-title-sm mt-10">Risk / reward scenarios</h2>
              <ul className="mt-6 space-y-3">
                {bars.map((bar) => (
                  <li key={bar.label}>
                    <div className="flex justify-between text-sm">
                      <span>{bar.label}</span>
                      <span>{money(bar.amount)}</span>
                    </div>
                    <div
                      className="mt-1 h-4 rounded bg-[var(--color-accent-soft)]"
                      role="img"
                      aria-label={`${bar.label}: ${money(bar.amount)}`}
                    >
                      <div
                        className="h-4 rounded bg-[var(--color-accent)]"
                        style={{
                          width: `${Math.max((bar.amount / maxBar) * 100, 1)}%`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )
        )}

        <h2 className="section-title-sm mt-10">Calculation history</h2>
        {history.length === 0 ? (
          <p className="mt-4 text-[var(--color-muted)]">
            No saved calculations yet. Run one and save it here.
          </p>
        ) : (
          <>
            <ul className="mt-6 space-y-4">
              {history.map((entry, index) => (
                <li key={index} className="surface p-4">
                  <p className="font-semibold">
                    {entry.positionType} · {entry.result.positionSizeRounded}{" "}
                    shares · {money(entry.result.riskAmount)} risk
                  </p>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">
                    Account {money(entry.accountSize)} · Entry{" "}
                    {money(entry.entryPrice)} · Stop {money(entry.stopLoss)} ·
                    1:1 target {money(entry.result.profit11)} · Risk{" "}
                    {entry.riskInput}
                    {entry.riskMode === "% of Account" ? "%" : " dollars"}
                  </p>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="button button-secondary mt-4"
              onClick={() => setHistory([])}
            >
              Clear all history
            </button>
          </>
        )}
      </section>
    </div>
  );
}
