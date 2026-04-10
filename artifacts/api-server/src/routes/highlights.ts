import { Router } from "express";
import { db } from "@workspace/db";
import { highlightsTable } from "@workspace/db";
import { GetDailyHighlightsQueryParams } from "@workspace/api-zod";
import { eq, desc } from "drizzle-orm";

const router = Router();

router.get("/highlights", async (req, res) => {
  const parseResult = GetDailyHighlightsQueryParams.safeParse(req.query);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid params" });
    return;
  }

  const { date } = parseResult.data;
  const targetDate = date ?? new Date().toISOString().split("T")[0];

  let highlights = await db
    .select()
    .from(highlightsTable)
    .where(eq(highlightsTable.highlightDate, targetDate))
    .orderBy(highlightsTable.rank);

  // Fallback: if no highlights for today, return the most recent available ones
  if (highlights.length === 0) {
    const latest = await db
      .select()
      .from(highlightsTable)
      .orderBy(desc(highlightsTable.highlightDate), highlightsTable.rank)
      .limit(3);
    highlights = latest;
  }

  res.json(highlights);
});

export default router;
