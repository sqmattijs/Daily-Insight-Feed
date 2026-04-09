import { Router } from "express";
import { db } from "@workspace/db";
import { highlightsTable } from "@workspace/db";
import { GetDailyHighlightsQueryParams } from "@workspace/api-zod";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/highlights", async (req, res) => {
  const parseResult = GetDailyHighlightsQueryParams.safeParse(req.query);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid params" });
    return;
  }

  const { date } = parseResult.data;
  const targetDate = date ?? new Date().toISOString().split("T")[0];

  const highlights = await db
    .select()
    .from(highlightsTable)
    .where(eq(highlightsTable.highlightDate, targetDate))
    .orderBy(highlightsTable.rank);

  res.json(highlights);
});

export default router;
