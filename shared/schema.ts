import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const matches = pgTable("matches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  playerName: text("player_name").notNull(),
  opponentName: text("opponent_name").notNull(),
  result: text("result", { enum: ["win", "loss", "draw"] }).notNull(),
  weight: decimal("weight", { precision: 5, scale: 1 }),
  gender: text("gender", { enum: ["male", "female", "other"] }),
  drink: text("drink", { enum: ["wine", "beer", "other"] }),
  alcoholPercentage: decimal("alcohol_percentage", { precision: 4, scale: 1 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertMatchSchema = createInsertSchema(matches).omit({
  id: true,
  createdAt: true,
});

export type InsertMatch = z.infer<typeof insertMatchSchema>;
export type Match = typeof matches.$inferSelect;
