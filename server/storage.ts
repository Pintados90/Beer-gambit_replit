import { type Match, type InsertMatch } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  createMatch(match: InsertMatch): Promise<Match>;
  getMatches(): Promise<Match[]>;
  getMatchById(id: string): Promise<Match | undefined>;
}

export class MemStorage implements IStorage {
  private matches: Map<string, Match>;

  constructor() {
    this.matches = new Map();
  }

  async createMatch(insertMatch: InsertMatch): Promise<Match> {
    const id = randomUUID();
    const match: Match = {
      ...insertMatch,
      id,
      weight: insertMatch.weight ?? null,
      gender: insertMatch.gender ?? null,
      drink: insertMatch.drink ?? null,
      alcoholPercentage: insertMatch.alcoholPercentage ?? null,
      createdAt: new Date(),
    };
    this.matches.set(id, match);
    return match;
  }

  async getMatches(): Promise<Match[]> {
    return Array.from(this.matches.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getMatchById(id: string): Promise<Match | undefined> {
    return this.matches.get(id);
  }
}

export const storage = new MemStorage();
