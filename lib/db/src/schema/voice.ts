import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const voicePostsTable = pgTable("voice_posts", {
  id: serial("id").primaryKey(),
  brand: text("brand").notNull(),
  country: text("country").notNull(),
  countryCode: text("country_code").notNull(),
  content: text("content").notNull(),
  sentiment: text("sentiment").notNull(), // positive | negative | neutral
  platform: text("platform").notNull().default("facebook"),
  postedAt: timestamp("posted_at").notNull().defaultNow(),
  engagement: integer("engagement").notNull().default(0),
  stasRelevance: text("stas_relevance").notNull(),
  postUrl: text("post_url"),
  salesTip: text("sales_tip"),
});

export const insertVoicePostSchema = createInsertSchema(voicePostsTable).omit({ id: true });
export type InsertVoicePost = z.infer<typeof insertVoicePostSchema>;
export type VoicePost = typeof voicePostsTable.$inferSelect;
