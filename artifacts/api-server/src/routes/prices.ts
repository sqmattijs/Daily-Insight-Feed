import { Router } from "express";
import { db } from "@workspace/db";
import { pricesTable } from "@workspace/db";
import { GetPricesQueryParams } from "@workspace/api-zod";
import { eq, desc, and, gte } from "drizzle-orm";

const router = Router();

function getTrend(current: number, threeMonthsAgo: number): "up" | "down" | "stable" {
  const change = ((current - threeMonthsAgo) / threeMonthsAgo) * 100;
  if (change > 1) return "up";
  if (change < -1) return "down";
  return "stable";
}

function getChangePercent(current: number, past: number): number {
  if (past === 0) return 0;
  return parseFloat((((current - past) / past) * 100).toFixed(2));
}

const PRICE_LABELS: Record<string, { label: string; unit: string; currency: string }> = {
  aluminum: { label: "Aluminium (LME)", unit: "EUR/ton", currency: "EUR" },
  diesel_be: { label: "Diesel Belgium", unit: "EUR/L", currency: "EUR" },
  diesel_nl: { label: "Diesel Netherlands", unit: "EUR/L", currency: "EUR" },
  diesel_fr: { label: "Diesel France", unit: "EUR/L", currency: "EUR" },
  diesel_de: { label: "Diesel Germany", unit: "EUR/L", currency: "EUR" },
  diesel_uk: { label: "Diesel UK", unit: "GBP/L", currency: "GBP" },
  steel_hrc: { label: "Steel HRC (MEPS)", unit: "EUR/ton", currency: "EUR" },
  oil: { label: "Crude Oil (Brent)", unit: "EUR/barrel", currency: "EUR" },
  gas: { label: "Natural Gas (TTF)", unit: "EUR/MWh", currency: "EUR" },
  euribor: { label: "EURIBOR 3M", unit: "%", currency: "EUR" },
  irs: { label: "IRS 5Y EUR", unit: "%", currency: "EUR" },
};

router.get("/prices", async (req, res) => {
  const parseResult = GetPricesQueryParams.safeParse(req.query);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid params" });
    return;
  }

  const { type } = parseResult.data;

  const threeMonthsAgo = new Date();
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
  const cutoffDate = threeMonthsAgo.toISOString().split("T")[0];

  let rows;
  if (type && type !== "all") {
    // Map from API type to DB type
    const dbType = type === "euribor" ? "euribor" : type;
    rows = await db
      .select()
      .from(pricesTable)
      .where(and(eq(pricesTable.type, dbType), gte(pricesTable.priceDate, cutoffDate)))
      .orderBy(pricesTable.priceDate);
  } else {
    rows = await db
      .select()
      .from(pricesTable)
      .where(gte(pricesTable.priceDate, cutoffDate))
      .orderBy(pricesTable.priceDate);
  }

  // Group by type
  const grouped: Record<string, typeof rows> = {};
  for (const row of rows) {
    grouped[row.type] = grouped[row.type] ?? [];
    grouped[row.type].push(row);
  }

  const datasets = Object.entries(grouped).map(([priceType, points]) => {
    const meta = PRICE_LABELS[priceType] ?? { label: priceType, unit: "", currency: "EUR" };
    const sorted = points.sort((a, b) => a.priceDate.localeCompare(b.priceDate));
    const current = sorted[sorted.length - 1]?.value ?? 0;
    const oldest = sorted[0]?.value ?? current;
    const oneMonthAgo = sorted[Math.max(0, sorted.length - 22)]?.value ?? oldest;
    const oneWeekAgo = sorted[Math.max(0, sorted.length - 5)]?.value ?? current;

    return {
      type: priceType,
      label: meta.label,
      unit: meta.unit,
      currency: meta.currency,
      dataPoints: sorted.map((p) => ({
        date: p.priceDate,
        value: p.value,
        label: null,
      })),
      currentValue: current,
      change1W: getChangePercent(current, oneWeekAgo),
      change1M: getChangePercent(current, oneMonthAgo),
      change3M: getChangePercent(current, oldest),
      trend: getTrend(current, oldest),
    };
  });

  res.json(datasets);
});

router.get("/prices/summary", async (req, res) => {
  // Get latest value for each price type
  const types = ["aluminum", "diesel_be", "diesel_nl", "diesel_fr", "diesel_de", "diesel_uk", "steel_hrc", "oil", "gas", "euribor", "irs"];

  const summaryData: Record<string, { value: number; unit: string; currency: string; trend: "up" | "down" | "stable"; changePercent: number }> = {};

  for (const priceType of types) {
    const latest = await db
      .select()
      .from(pricesTable)
      .where(eq(pricesTable.type, priceType))
      .orderBy(desc(pricesTable.priceDate))
      .limit(1);

    const oneWeekAgo = await db
      .select()
      .from(pricesTable)
      .where(eq(pricesTable.type, priceType))
      .orderBy(desc(pricesTable.priceDate))
      .limit(1)
      .offset(5);

    const current = latest[0]?.value ?? 0;
    const past = oneWeekAgo[0]?.value ?? current;
    const meta = PRICE_LABELS[priceType] ?? { label: priceType, unit: "", currency: "EUR" };

    summaryData[priceType] = {
      value: current,
      unit: meta.unit,
      currency: meta.currency,
      trend: getTrend(current, past),
      changePercent: getChangePercent(current, past),
    };
  }

  res.json({
    aluminum: summaryData["aluminum"],
    dieselBE: summaryData["diesel_be"],
    dieselNL: summaryData["diesel_nl"],
    dieselFR: summaryData["diesel_fr"],
    dieselDE: summaryData["diesel_de"],
    dieselUK: summaryData["diesel_uk"],
    steelHRC: summaryData["steel_hrc"],
    oil: summaryData["oil"],
    gas: summaryData["gas"],
    euribor3M: summaryData["euribor"],
    updatedAt: new Date().toISOString(),
  });
});

export default router;
