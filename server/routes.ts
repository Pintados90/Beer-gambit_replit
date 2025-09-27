import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMatchSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Tournament match routes
  
  // Get all matches
  app.get("/api/matches", async (req, res) => {
    try {
      const matches = await storage.getMatches();
      res.json(matches);
    } catch (error) {
      console.error("Error fetching matches:", error);
      res.status(500).json({ error: "Failed to fetch matches" });
    }
  });

  // Create a new match
  app.post("/api/matches", async (req, res) => {
    try {
      // Preprocess request body to convert empty strings to undefined for optional fields
      const processedBody = {
        ...req.body,
        weight: req.body.weight === "" ? undefined : req.body.weight,
        alcoholPercentage: req.body.alcoholPercentage === "" ? undefined : req.body.alcoholPercentage,
        gender: req.body.gender === "" ? undefined : req.body.gender,
        drink: req.body.drink === "" ? undefined : req.body.drink,
      };
      
      const validatedData = insertMatchSchema.parse(processedBody);
      const match = await storage.createMatch(validatedData);
      res.status(201).json(match);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid match data", details: error.errors });
      } else {
        console.error("Error creating match:", error);
        res.status(500).json({ error: "Failed to create match" });
      }
    }
  });

  // Get a specific match by ID
  app.get("/api/matches/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const match = await storage.getMatchById(id);
      
      if (!match) {
        res.status(404).json({ error: "Match not found" });
        return;
      }
      
      res.json(match);
    } catch (error) {
      console.error("Error fetching match:", error);
      res.status(500).json({ error: "Failed to fetch match" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
