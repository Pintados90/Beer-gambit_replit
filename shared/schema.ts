import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, decimal, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  name: text("name").notNull(),
  isAdmin: boolean("is_admin").default(false).notNull(),
  weight: decimal("weight", { precision: 5, scale: 1 }),
  gender: text("gender", { enum: ["male", "female", "other"] }),
  drink: text("drink", { enum: ["wine", "beer", "other"] }),
  alcoholPercentage: decimal("alcohol_percentage", { precision: 4, scale: 1 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tournaments table
export const tournaments = pgTable("tournaments", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  name: text("name").notNull(),
  description: text("description"),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"),
  isActive: boolean("is_active").default(true).notNull(),
  createdBy: integer("created_by").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tournament participants table
export const tournamentParticipants = pgTable("tournament_participants", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  tournamentId: integer("tournament_id").references(() => tournaments.id).notNull(),
  userId: integer("user_id").references(() => users.id).notNull(),
  joinedAt: timestamp("joined_at").defaultNow().notNull(),
});

// Matches table
export const matches = pgTable("matches", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  tournamentId: integer("tournament_id").references(() => tournaments.id).notNull(),
  playerId: integer("player_id").references(() => users.id).notNull(),
  opponentId: integer("opponent_id").references(() => users.id).notNull(),
  result: text("result", { enum: ["win", "loss", "draw"] }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  createdTournaments: many(tournaments),
  participations: many(tournamentParticipants),
  playerMatches: many(matches, { relationName: "playerMatches" }),
  opponentMatches: many(matches, { relationName: "opponentMatches" }),
}));

export const tournamentsRelations = relations(tournaments, ({ one, many }) => ({
  creator: one(users, {
    fields: [tournaments.createdBy],
    references: [users.id],
  }),
  participants: many(tournamentParticipants),
  matches: many(matches),
}));

export const tournamentParticipantsRelations = relations(tournamentParticipants, ({ one }) => ({
  tournament: one(tournaments, {
    fields: [tournamentParticipants.tournamentId],
    references: [tournaments.id],
  }),
  user: one(users, {
    fields: [tournamentParticipants.userId],
    references: [users.id],
  }),
}));

export const matchesRelations = relations(matches, ({ one }) => ({
  tournament: one(tournaments, {
    fields: [matches.tournamentId],
    references: [tournaments.id],
  }),
  player: one(users, {
    fields: [matches.playerId],
    references: [users.id],
    relationName: "playerMatches",
  }),
  opponent: one(users, {
    fields: [matches.opponentId],
    references: [users.id],
    relationName: "opponentMatches",
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertTournamentSchema = createInsertSchema(tournaments).omit({
  id: true,
  createdAt: true,
});

export const insertTournamentParticipantSchema = createInsertSchema(tournamentParticipants).omit({
  id: true,
  joinedAt: true,
});

export const insertMatchSchema = createInsertSchema(matches).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Tournament = typeof tournaments.$inferSelect;
export type InsertTournament = z.infer<typeof insertTournamentSchema>;
export type TournamentParticipant = typeof tournamentParticipants.$inferSelect;
export type InsertTournamentParticipant = z.infer<typeof insertTournamentParticipantSchema>;
export type Match = typeof matches.$inferSelect;
export type InsertMatch = z.infer<typeof insertMatchSchema>;
