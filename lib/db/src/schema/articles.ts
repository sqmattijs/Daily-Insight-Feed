import { pgTable, text, serial, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const articlesTable = pgTable("articles", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  bullets: jsonb("bullets").$type<string[]>().notNull().default([]),
  keywords: jsonb("keywords").$type<string[]>().notNull().default([]),
  source: text("source").notNull(),
  sourceUrl: text("source_url").notNull(),
  category: text("category").notNull(), // macro | transport | voice
  stasImpact: text("stas_impact").notNull(),
  imageUrl: text("image_url"),
  language: text("language").default("nl"),
  publishedAt: timestamp("published_at").notNull().defaultNow(),
  fetchedAt: timestamp("fetched_at").notNull().defaultNow(),
});

export const insertArticleSchema = createInsertSchema(articlesTable).omit({ id: true });
export type InsertArticle = z.infer<typeof insertArticleSchema>;
export type Article = typeof articlesTable.$inferSelect;
