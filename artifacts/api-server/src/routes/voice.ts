import { Router } from "express";
import { db } from "@workspace/db";
import { voicePostsTable } from "@workspace/db";
import { GetVoiceOfCustomerQueryParams } from "@workspace/api-zod";
import { eq, and, desc } from "drizzle-orm";

const router = Router();

router.get("/voice", async (req, res) => {
  const parseResult = GetVoiceOfCustomerQueryParams.safeParse(req.query);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid params" });
    return;
  }

  const { country, brand } = parseResult.data;

  const conditions = [];
  if (country) {
    conditions.push(eq(voicePostsTable.countryCode, country));
  }
  if (brand) {
    conditions.push(eq(voicePostsTable.brand, brand));
  }

  let posts;
  if (conditions.length > 0) {
    posts = await db
      .select()
      .from(voicePostsTable)
      .where(and(...conditions))
      .orderBy(desc(voicePostsTable.postedAt));
  } else {
    posts = await db
      .select()
      .from(voicePostsTable)
      .orderBy(desc(voicePostsTable.postedAt));
  }

  res.json(posts);
});

export default router;
