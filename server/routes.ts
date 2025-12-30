import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { civicContent, healthFacilities, jobs, products } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth Setup
  await setupAuth(app);
  registerAuthRoutes(app);

  // === INFO-HUB ===
  app.get(api.civic.list.path, async (req, res) => {
    const category = req.query.category as string | undefined;
    const content = await storage.getCivicContent(category);
    res.json(content);
  });

  app.get(api.civic.get.path, async (req, res) => {
    const item = await storage.getCivicContentById(Number(req.params.id));
    if (!item) return res.status(404).json({ message: "Content not found" });
    res.json(item);
  });

  // === REPORTS ===
  app.post(api.reports.create.path, async (req, res) => {
    try {
      const input = api.reports.create.input.parse(req.body);
      const report = await storage.createReport(input);
      res.status(201).json(report);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.reports.list.path, async (req, res) => {
    const reports = await storage.getReports();
    res.json(reports);
  });

  // === JOBS ===
  app.get(api.jobs.list.path, async (req, res) => {
    const type = req.query.type as string | undefined;
    const jobsList = await storage.getJobs(type);
    res.json(jobsList);
  });

  app.post(api.jobs.create.path, async (req, res) => {
    try {
      const input = api.jobs.create.input.parse(req.body);
      const job = await storage.createJob(input);
      res.status(201).json(job);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // === HEALTH ===
  app.get(api.health.list.path, async (req, res) => {
    const district = req.query.district as string | undefined;
    const facilities = await storage.getHealthFacilities(district);
    res.json(facilities);
  });

  // === PRODUCTS ===
  app.get(api.products.list.path, async (req, res) => {
    const category = req.query.category as string | undefined;
    const productsList = await storage.getProducts(category);
    res.json(productsList);
  });

  app.post(api.products.create.path, async (req, res) => {
    try {
      const input = api.products.create.input.parse(req.body);
      const product = await storage.createProduct(input);
      res.status(201).json(product);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Seed Data
  seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingContent = await storage.getCivicContent();
  if (existingContent.length === 0) {
    await db.insert(civicContent).values([
      { title: "How to get a Birth Certificate", category: "civic", content: "Step-by-step guide..." },
      { title: "Malaria Prevention Tips", category: "health", content: "Use mosquito nets..." },
    ]);

    await db.insert(healthFacilities).values([
      { name: "General Hospital Yaoundé", type: "public", district: "Yaoundé", services: ["General", "Emergency"] },
      { name: "Douala Laquintinie", type: "public", district: "Douala", services: ["General", "Maternity"] },
    ]);

    await db.insert(jobs).values([
      { title: "Senior React Developer", type: "formal", description: "Remote position...", budget: "Negotiable" },
      { title: "Plumber Needed", type: "gig", description: "Fix leak in Bonapriso", budget: "10,000 FCFA" },
    ]);

    await db.insert(products).values([
      { name: "Bamenda Coffee", description: "Rich arabica coffee", price: 2500, category: "Food" },
      { name: "Handwoven Basket", description: "Traditional design", price: 5000, category: "Crafts" },
    ]);
  }
}
