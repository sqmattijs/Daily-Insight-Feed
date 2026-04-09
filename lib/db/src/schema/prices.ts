import { pgTable, serial, text, real, date, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const pricesTable = pgTable("prices", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(), // aluminum | diesel_be | diesel_fr | diesel_de | diesel_uk | steel_hrc | oil | gas | euribor | irs
  value: real("value").notNull(),
  unit: text("unit").notNull(),
  currency: text("currency").notNull().default("EUR"),
  priceDate: date("price_date").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertPriceSchema = createInsertSchema(pricesTable).omit({ id: true, createdAt: true });
export type InsertPrice = z.infer<typeof insertPriceSchema>;
export type Price = typeof pricesTable.$inferSelect;
