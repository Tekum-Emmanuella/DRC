import { 
  civicContent, reports, jobs, healthFacilities, products, profiles,
  type CivicContent, type Report, type Job, type HealthFacility, type Product, type Profile,
  type InsertReport, type InsertJob, type InsertProduct, type InsertProfile
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Profiles
  getProfile(userId: string): Promise<Profile | undefined>;
  createProfile(profile: InsertProfile): Promise<Profile>;
  
  // Civic Content
  getCivicContent(category?: string): Promise<CivicContent[]>;
  getCivicContentById(id: number): Promise<CivicContent | undefined>;

  // Reports
  createReport(report: InsertReport): Promise<Report>;
  getReports(): Promise<Report[]>;

  // Jobs
  getJobs(type?: string): Promise<Job[]>;
  createJob(job: InsertJob): Promise<Job>;

  // Health
  getHealthFacilities(district?: string): Promise<HealthFacility[]>;

  // Products
  getProducts(category?: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
}

export class DatabaseStorage implements IStorage {
  async getProfile(userId: string): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).where(eq(profiles.userId, userId));
    return profile;
  }

  async createProfile(profile: InsertProfile): Promise<Profile> {
    const [newProfile] = await db.insert(profiles).values(profile).returning();
    return newProfile;
  }

  async getCivicContent(category?: string): Promise<CivicContent[]> {
    if (category) {
      return db.select().from(civicContent).where(eq(civicContent.category, category));
    }
    return db.select().from(civicContent);
  }

  async getCivicContentById(id: number): Promise<CivicContent | undefined> {
    const [item] = await db.select().from(civicContent).where(eq(civicContent.id, id));
    return item;
  }

  async createReport(report: InsertReport): Promise<Report> {
    const [newReport] = await db.insert(reports).values(report).returning();
    return newReport;
  }

  async getReports(): Promise<Report[]> {
    return db.select().from(reports).orderBy(desc(reports.createdAt));
  }

  async getJobs(type?: string): Promise<Job[]> {
    if (type) {
      return db.select().from(jobs).where(eq(jobs.type, type)).orderBy(desc(jobs.createdAt));
    }
    return db.select().from(jobs).orderBy(desc(jobs.createdAt));
  }

  async createJob(job: InsertJob): Promise<Job> {
    const [newJob] = await db.insert(jobs).values(job).returning();
    return newJob;
  }

  async getHealthFacilities(district?: string): Promise<HealthFacility[]> {
    if (district) {
      return db.select().from(healthFacilities).where(eq(healthFacilities.district, district));
    }
    return db.select().from(healthFacilities);
  }

  async getProducts(category?: string): Promise<Product[]> {
    if (category) {
      return db.select().from(products).where(eq(products.category, category)).orderBy(desc(products.createdAt));
    }
    return db.select().from(products).orderBy(desc(products.createdAt));
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }
}

export const storage = new DatabaseStorage();
