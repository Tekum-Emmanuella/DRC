import { pgTable, text, serial, integer, boolean, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";

export * from "./models/auth";

// === PROFILES (Extends Auth Users) ===
export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull().unique(),
  role: text("role", { enum: ["citizen", "worker", "provider", "merchant"] }).default("citizen").notNull(),
  bio: text("bio"),
  location: text("location"),
  skills: text("skills").array(), // For "Digital CV"
});

// === INFO-HUB (Civic & Health Content) ===
export const civicContent = pgTable("civic_content", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category", { enum: ["civic", "health", "education"] }).notNull(),
  content: text("content").notNull(),
  verified: boolean("verified").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// === CRISIS & CORRUPTION REPORTS ===
export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id), // Changed to varchar
  type: text("type", { enum: ["corruption", "infrastructure", "crisis"] }).notNull(),
  description: text("description").notNull(),
  location: text("location").notNull(),
  status: text("status", { enum: ["submitted", "verified", "resolved"] }).default("submitted"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === SKILLS & GIGS ===
export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  employerId: varchar("employer_id").references(() => users.id), // Changed to varchar
  title: text("title").notNull(),
  type: text("type", { enum: ["formal", "gig"] }).notNull(),
  description: text("description").notNull(),
  budget: text("budget"),
  status: text("status", { enum: ["open", "closed"] }).default("open"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === HEALTH-CONNECT DIRECTORY ===
export const healthFacilities = pgTable("health_facilities", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type", { enum: ["public", "private", "mission"] }).notNull(),
  district: text("district").notNull(),
  contact: text("contact"),
  services: text("services").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

// === E-COMMERCE PRODUCTS ===
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  sellerId: varchar("seller_id").references(() => users.id), // Changed to varchar
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === SCHEMAS ===
export const insertProfileSchema = createInsertSchema(profiles).omit({ id: true });
export const insertCivicContentSchema = createInsertSchema(civicContent).omit({ id: true, createdAt: true });
export const insertReportSchema = createInsertSchema(reports).omit({ id: true, createdAt: true, status: true });
export const insertJobSchema = createInsertSchema(jobs).omit({ id: true, createdAt: true, status: true });
export const insertHealthFacilitySchema = createInsertSchema(healthFacilities).omit({ id: true, createdAt: true });
export const insertProductSchema = createInsertSchema(products).omit({ id: true, createdAt: true });

// === TYPES ===
export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = z.infer<typeof insertProfileSchema>;

export type CivicContent = typeof civicContent.$inferSelect;
export type Report = typeof reports.$inferSelect;
export type Job = typeof jobs.$inferSelect;
export type HealthFacility = typeof healthFacilities.$inferSelect;
export type Product = typeof products.$inferSelect;
