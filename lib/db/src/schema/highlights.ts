import { pgTable, serial, text, integer, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const highlightsTable = pgTable("highlights", {
  id: serial("id").primaryKey(),
  rank: integer("rank").notNull(), // 1, 2, 3
  title: text("title").notNull(),
  message: text("message").notNull(),
  category: text("category").notNull(), // macro | transport | voice
  importance: text("importance").notNull().default("high"), // critical | high | medium
  relatedArticleId: integer("related_article_id"),
  highlightDate: date("highlight_date").notNull(),
});

export const insertHighlightSchema = createInsertSchema(highlightsTable).omit({ id: true });
export type InsertHighlight = z.infer<typeof insertHighlightSchema>;
export type Highlight = typeof highlightsTable.$inferSelect;
