import { Router } from "express";
import { db } from "@workspace/db";
import { articlesTable, ratingsTable } from "@workspace/db";
import { GetArticlesQueryParams, RateArticleBody } from "@workspace/api-zod";
import { eq, and, desc, sql } from "drizzle-orm";

const router = Router();

router.get("/articles", async (req, res) => {
  const parseResult = GetArticlesQueryParams.safeParse(req.query);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid query params" });
    return;
  }

  const { category, date, source, language } = parseResult.data;

  let query = db
    .select({
      id: articlesTable.id,
      title: articlesTable.title,
      summary: articlesTable.summary,
      bullets: articlesTable.bullets,
      keywords: articlesTable.keywords,
      source: articlesTable.source,
      sourceUrl: articlesTable.sourceUrl,
      category: articlesTable.category,
      stasImpact: articlesTable.stasImpact,
      imageUrl: articlesTable.imageUrl,
      language: articlesTable.language,
      publishedAt: articlesTable.publishedAt,
      fetchedAt: articlesTable.fetchedAt,
      rating: ratingsTable.rating,
    })
    .from(articlesTable)
    .leftJoin(ratingsTable, eq(articlesTable.id, ratingsTable.articleId));

  const conditions = [];

  if (category && category !== "all") {
    conditions.push(eq(articlesTable.category, category));
  }

  if (source) {
    conditions.push(eq(articlesTable.source, source));
  }

  // Language filter: if requested language exists use it, otherwise fall back to "en"
  if (language) {
    conditions.push(eq(articlesTable.language, language));
  }

  if (conditions.length > 0) {
    let articles = await query.where(and(...conditions)).orderBy(desc(articlesTable.publishedAt));
    // If language filter returned nothing, fall back to English
    if (articles.length === 0 && language && language !== "en") {
      const fallbackConditions = conditions.filter(c => c !== conditions[conditions.length - 1]);
      fallbackConditions.push(eq(articlesTable.language, "en"));
      if (fallbackConditions.length > 0) {
        articles = await query.where(and(...fallbackConditions)).orderBy(desc(articlesTable.publishedAt));
      }
    }
    res.json(articles);
  } else {
    const articles = await query.orderBy(desc(articlesTable.publishedAt));
    res.json(articles);
  }
});

router.get("/articles/stats", async (req, res) => {
  const today = new Date().toISOString().split("T")[0];

  const counts = await db
    .select({
      category: articlesTable.category,
      count: sql<number>`count(*)::int`,
    })
    .from(articlesTable)
    .groupBy(articlesTable.category);

  const total = counts.reduce((sum, r) => sum + r.count, 0);
  const macro = counts.find((r) => r.category === "macro")?.count ?? 0;
  const transport = counts.find((r) => r.category === "transport")?.count ?? 0;
  const voice = counts.find((r) => r.category === "voice")?.count ?? 0;

  const ratedCount = await db
    .select({ count: sql<number>`count(distinct article_id)::int` })
    .from(ratingsTable);

  res.json({
    total,
    macro,
    transport,
    voice,
    rated: ratedCount[0]?.count ?? 0,
    unrated: total - (ratedCount[0]?.count ?? 0),
    date: today,
  });
});

router.get("/articles/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  const articles = await db
    .select({
      id: articlesTable.id,
      title: articlesTable.title,
      summary: articlesTable.summary,
      bullets: articlesTable.bullets,
      keywords: articlesTable.keywords,
      source: articlesTable.source,
      sourceUrl: articlesTable.sourceUrl,
      category: articlesTable.category,
      stasImpact: articlesTable.stasImpact,
      imageUrl: articlesTable.imageUrl,
      language: articlesTable.language,
      publishedAt: articlesTable.publishedAt,
      fetchedAt: articlesTable.fetchedAt,
      rating: ratingsTable.rating,
    })
    .from(articlesTable)
    .leftJoin(ratingsTable, eq(articlesTable.id, ratingsTable.articleId))
    .where(eq(articlesTable.id, id))
    .limit(1);

  if (articles.length === 0) {
    res.status(404).json({ error: "Not found" });
    return;
  }

  res.json(articles[0]);
});

router.post("/ratings", async (req, res) => {
  const parseResult = RateArticleBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid body" });
    return;
  }

  const { articleId, rating } = parseResult.data;

  // Upsert: delete old rating if exists, then insert
  await db.delete(ratingsTable).where(eq(ratingsTable.articleId, articleId));

  const [inserted] = await db
    .insert(ratingsTable)
    .values({ articleId, rating })
    .returning();

  res.status(201).json(inserted);
});

router.get("/ratings/preferences", async (req, res) => {
  // Get all rated articles and compute preferences
  const ratedArticles = await db
    .select({
      articleId: ratingsTable.articleId,
      rating: ratingsTable.rating,
      category: articlesTable.category,
      source: articlesTable.source,
      keywords: articlesTable.keywords,
    })
    .from(ratingsTable)
    .leftJoin(articlesTable, eq(ratingsTable.articleId, articlesTable.id));

  const totalRatings = ratedArticles.length;
  const positiveRatings = ratedArticles.filter((r) => r.rating === 1);
  const negativeRatings = ratedArticles.filter((r) => r.rating === -1);

  // Count preferred categories
  const catCounts: Record<string, { pos: number; neg: number }> = {};
  const srcCounts: Record<string, { pos: number; neg: number }> = {};
  const kwCounts: Record<string, { pos: number; neg: number }> = {};

  for (const r of ratedArticles) {
    const cat = r.category ?? "unknown";
    catCounts[cat] = catCounts[cat] ?? { pos: 0, neg: 0 };
    if (r.rating === 1) catCounts[cat].pos++;
    else catCounts[cat].neg++;

    const src = r.source ?? "unknown";
    srcCounts[src] = srcCounts[src] ?? { pos: 0, neg: 0 };
    if (r.rating === 1) srcCounts[src].pos++;
    else srcCounts[src].neg++;

    const kws = (r.keywords as string[]) ?? [];
    for (const kw of kws) {
      kwCounts[kw] = kwCounts[kw] ?? { pos: 0, neg: 0 };
      if (r.rating === 1) kwCounts[kw].pos++;
      else kwCounts[kw].neg++;
    }
  }

  const preferredCategories = Object.entries(catCounts)
    .filter(([, v]) => v.pos > v.neg)
    .sort((a, b) => b[1].pos - a[1].pos)
    .map(([k]) => k);

  const preferredSources = Object.entries(srcCounts)
    .filter(([, v]) => v.pos > v.neg)
    .sort((a, b) => b[1].pos - a[1].pos)
    .map(([k]) => k);

  const preferredKeywords = Object.entries(kwCounts)
    .filter(([, v]) => v.pos > v.neg)
    .sort((a, b) => b[1].pos - a[1].pos)
    .slice(0, 10)
    .map(([k]) => k);

  const avoidedKeywords = Object.entries(kwCounts)
    .filter(([, v]) => v.neg > v.pos)
    .sort((a, b) => b[1].neg - a[1].neg)
    .slice(0, 10)
    .map(([k]) => k);

  res.json({
    preferredCategories,
    preferredSources,
    preferredKeywords,
    avoidedKeywords,
    totalRatings,
    positiveRate: totalRatings > 0 ? positiveRatings.length / totalRatings : 0,
  });
});

export default router;
