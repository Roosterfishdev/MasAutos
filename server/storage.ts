import { users, agencies, cars, likes, type InsertUser, type InsertAgency, type InsertCar, type InsertLike } from "@shared/schema";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq, and } from "drizzle-orm";
import { randomUUID } from "crypto";
import bcrypt from "bcrypt";

type SelectUser = typeof users.$inferSelect;
type SelectAgency = typeof agencies.$inferSelect;
type SelectCar = typeof cars.$inferSelect;
type SelectLike = typeof likes.$inferSelect;

export interface IStorage {
  // Users
  getUser(id: string): Promise<SelectUser | undefined>;
  getUserByEmail(email: string): Promise<SelectUser | undefined>;
  createUser(insertUser: InsertUser): Promise<SelectUser>;
  validateUserCredentials(email: string, password: string): Promise<SelectUser | null>;

  // Agencies
  getAgency(id: string): Promise<SelectAgency | undefined>;
  getAgencyByUserId(userId: string): Promise<SelectAgency | undefined>;
  createAgency(insertAgency: InsertAgency): Promise<SelectAgency>;
  updateAgency(id: string, updateData: Partial<InsertAgency>): Promise<SelectAgency | undefined>;

  // Cars
  getCars(): Promise<SelectCar[]>;
  getCarsByUserId(userId: string): Promise<SelectCar[]>;
  getCar(id: string): Promise<SelectCar | undefined>;
  createCar(insertCar: InsertCar): Promise<SelectCar>;
  updateCar(id: string, updateData: Partial<InsertCar>): Promise<SelectCar | undefined>;
  deleteCar(id: string): Promise<boolean>;

  // Likes
  getLikesByUserId(userId: string): Promise<SelectLike[]>;
  getLike(userId: string, carId: string): Promise<SelectLike | undefined>;
  createLike(insertLike: InsertLike): Promise<SelectLike>;
  deleteLike(userId: string, carId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users = new Map<string, SelectUser>();
  private agencies = new Map<string, SelectAgency>();
  private cars = new Map<string, SelectCar>();
  private likes = new Map<string, SelectLike>();

  constructor() {
    this.initialize();
  }

  async initialize() {
    // Create sample individual user
    const individualUser: InsertUser = {
      id: "sample-user-123",
      email: "user@example.com",
      role: "individual",
      firstName: "John",
      lastName: "Doe",
      phone: "8888-1234"
    };
    const createdUser = await this.createUser(individualUser);

    // Create sample agency user
    const agencyUser: InsertUser = {
      id: "agency-user-456",
      email: "agency@premiummotors.co.cr",
      role: "agency",
      firstName: "Agency",
      lastName: "Owner",
      phone: "2289-5678"
    };
    const createdAgencyUser = await this.createUser(agencyUser);

    // Create sample agency
    const sampleAgency: InsertAgency = {
      userId: createdAgencyUser.id,
      name: "Premium Motors CR",
      address: "200m norte del BCR, Escazú",
      provincia: "San José",
      canton: "Escazú",
      contactEmail: "contact@premiummotors.co.cr",
      contactPhone: "2289-5678",
      whatsapp: "8888-9999",
      website: "https://premiummotors.co.cr",
      description: "Su fuente confiable para vehículos usados de calidad en Costa Rica"
    };
    await this.createAgency(sampleAgency);

    // Create sample cars
    const sampleCars: InsertCar[] = [
      {
        userId: createdUser.id,
        title: "2022 Toyota Camry - Excellent Condition",
        make: "Toyota",
        model: "Camry",
        year: 2022,
        mileage: 15000,
        condition: "like new",
        price: "15000000.00",
        currency: "CRC",
        description: "Beautiful Toyota Camry in excellent condition. Well maintained, single owner.",
        type: "sedan",
        acceptsTrade: false,
        fuelType: "gas",
        images: [
          "https://images.unsplash.com/photo-1549924231-f129b911e442?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
          "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
          "https://images.unsplash.com/photo-1559416523-140ddc3d238c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80"
        ],
        videos: []
      },
      {
        userId: createdAgencyUser.id,
        title: "2021 Honda Civic - Great Fuel Economy",
        make: "Honda",
        model: "Civic",
        year: 2021,
        mileage: 25000,
        condition: "used",
        price: "28000.00",
        currency: "USD",
        description: "Honda Civic with excellent fuel economy. Perfect for city driving.",
        type: "sedan",
        acceptsTrade: true,
        fuelType: "gas",
        images: [
          "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
          "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
          "https://images.unsplash.com/photo-1563720223185-11003d516935?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80"
        ],
        videos: []
      }
    ];

    for (const carData of sampleCars) {
      await this.createCar(carData);
    }
  }

  // User management methods
  async getUser(id: string): Promise<SelectUser | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<SelectUser | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<SelectUser> {
    const id = insertUser.id || randomUUID();
    const user: SelectUser = { 
      ...insertUser, 
      id,
      createdAt: new Date(),
      // Ensure all required fields are present with proper types
      firstName: insertUser.firstName || null,
      lastName: insertUser.lastName || null,
      phone: insertUser.phone || null
    };
    this.users.set(id, user);
    return user;
  }

  async validateUserCredentials(email: string, password: string): Promise<SelectUser | null> {
    // This method is no longer needed since we use Supabase Auth
    // Keeping for interface compatibility
    return null;
  }

  // Agency management methods
  async getAgency(id: string): Promise<SelectAgency | undefined> {
    return this.agencies.get(id);
  }

  async getAgencyByUserId(userId: string): Promise<SelectAgency | undefined> {
    return Array.from(this.agencies.values()).find(
      (agency) => agency.userId === userId,
    );
  }

  async createAgency(insertAgency: InsertAgency): Promise<SelectAgency> {
    const id = randomUUID();
    const agency: SelectAgency = { 
      ...insertAgency,
      id,
      isTrialActive: true,
      trialEndsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      createdAt: new Date(),
      // Ensure all fields have proper null types
      address: insertAgency.address || null,
      provincia: insertAgency.provincia || null,
      canton: insertAgency.canton || null,
      contactEmail: insertAgency.contactEmail || null,
      contactPhone: insertAgency.contactPhone || null,
      whatsapp: insertAgency.whatsapp || null,
      website: insertAgency.website || null,
      description: insertAgency.description || null,
      logoUrl: insertAgency.logoUrl || null
    };
    this.agencies.set(id, agency);
    return agency;
  }

  async updateAgency(id: string, updateData: Partial<InsertAgency>): Promise<SelectAgency | undefined> {
    const agency = this.agencies.get(id);
    if (!agency) return undefined;
    
    const updatedAgency = { ...agency, ...updateData };
    this.agencies.set(id, updatedAgency);
    return updatedAgency;
  }

  // Car management methods
  async getCars(): Promise<SelectCar[]> {
    return Array.from(this.cars.values());
  }

  async getCarsByUserId(userId: string): Promise<SelectCar[]> {
    return Array.from(this.cars.values()).filter(
      (car) => car.userId === userId,
    );
  }

  async getCar(id: string): Promise<SelectCar | undefined> {
    return this.cars.get(id);
  }

  async createCar(insertCar: InsertCar): Promise<SelectCar> {
    const id = randomUUID();
    const car: SelectCar = { 
      ...insertCar, 
      id,
      status: insertCar.status || "available",
      createdAt: new Date(),
      // Ensure proper null types
      description: insertCar.description || null,
      images: insertCar.images || [],
      videos: insertCar.videos || [],
      features: insertCar.features || [],
      currency: insertCar.currency || "CRC",
      acceptsTrade: insertCar.acceptsTrade ?? false
    };
    this.cars.set(id, car);
    return car;
  }

  async updateCar(id: string, updateData: Partial<InsertCar>): Promise<SelectCar | undefined> {
    const car = this.cars.get(id);
    if (!car) return undefined;
    
    const updatedCar = { ...car, ...updateData };
    this.cars.set(id, updatedCar);
    return updatedCar;
  }

  async deleteCar(id: string): Promise<boolean> {
    return this.cars.delete(id);
  }

  // Likes management methods
  async getLikesByUserId(userId: string): Promise<SelectLike[]> {
    return Array.from(this.likes.values()).filter(
      (like) => like.userId === userId,
    );
  }

  async getLike(userId: string, carId: string): Promise<SelectLike | undefined> {
    return Array.from(this.likes.values()).find(
      (like) => like.userId === userId && like.carId === carId,
    );
  }

  async createLike(insertLike: InsertLike): Promise<SelectLike> {
    const id = randomUUID();
    const like: SelectLike = { 
      ...insertLike, 
      id,
      createdAt: new Date()
    };
    this.likes.set(id, like);
    return like;
  }

  async deleteLike(userId: string, carId: string): Promise<boolean> {
    const existingLike = await this.getLike(userId, carId);
    if (!existingLike) return false;
    return this.likes.delete(existingLike.id);
  }
}

// Database Storage Implementation
export class DatabaseStorage implements IStorage {
  private db;

  constructor() {
    const queryClient = postgres(process.env.DATABASE_URL!);
    this.db = drizzle(queryClient);
  }

  // Users
  async getUser(id: string): Promise<SelectUser | undefined> {
    const result = await this.db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByEmail(email: string): Promise<SelectUser | undefined> {
    const result = await this.db.select().from(users).where(eq(users.email, email));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<SelectUser> {
    const result = await this.db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async validateUserCredentials(email: string, password: string): Promise<SelectUser | null> {
    // This method is no longer used since we use Supabase Auth
    // Keeping for interface compatibility
    return null;
  }

  // Agencies
  async getAgency(id: string): Promise<SelectAgency | undefined> {
    const result = await this.db.select().from(agencies).where(eq(agencies.id, id));
    return result[0];
  }

  async getAgencyByUserId(userId: string): Promise<SelectAgency | undefined> {
    const result = await this.db.select().from(agencies).where(eq(agencies.userId, userId));
    return result[0];
  }

  async createAgency(insertAgency: InsertAgency): Promise<SelectAgency> {
    const result = await this.db.insert(agencies).values(insertAgency).returning();
    return result[0];
  }

  async updateAgency(id: string, updateData: Partial<InsertAgency>): Promise<SelectAgency | undefined> {
    const result = await this.db.update(agencies)
      .set(updateData)
      .where(eq(agencies.id, id))
      .returning();
    return result[0];
  }

  // Cars
  async getCars(): Promise<SelectCar[]> {
    return await this.db.select().from(cars);
  }

  async getCarsByUserId(userId: string): Promise<SelectCar[]> {
    return await this.db.select().from(cars).where(eq(cars.userId, userId));
  }

  async getCar(id: string): Promise<SelectCar | undefined> {
    const result = await this.db.select().from(cars).where(eq(cars.id, id));
    return result[0];
  }

  async createCar(insertCar: InsertCar): Promise<SelectCar> {
    const result = await this.db.insert(cars).values({
      ...insertCar,
      status: insertCar.status || "available"
    }).returning();
    return result[0];
  }

  async updateCar(id: string, updateData: Partial<InsertCar>): Promise<SelectCar | undefined> {
    const result = await this.db.update(cars)
      .set(updateData)
      .where(eq(cars.id, id))
      .returning();
    return result[0];
  }

  async deleteCar(id: string): Promise<boolean> {
    const result = await this.db.delete(cars).where(eq(cars.id, id)).returning();
    return result.length > 0;
  }

  // Likes
  async getLikesByUserId(userId: string): Promise<SelectLike[]> {
    return await this.db.select().from(likes).where(eq(likes.userId, userId));
  }

  async getLike(userId: string, carId: string): Promise<SelectLike | undefined> {
    const result = await this.db.select().from(likes)
      .where(and(eq(likes.userId, userId), eq(likes.carId, carId)));
    return result[0];
  }

  async createLike(insertLike: InsertLike): Promise<SelectLike> {
    const result = await this.db.insert(likes).values(insertLike).returning();
    return result[0];
  }

  async deleteLike(userId: string, carId: string): Promise<boolean> {
    const result = await this.db.delete(likes)
      .where(and(eq(likes.userId, userId), eq(likes.carId, carId)))
      .returning();
    return result.length > 0;
  }
}

// Use database storage if DATABASE_URL is available and accessible, otherwise fall back to memory storage
let storage: IStorage;

async function initializeStorage() {
  if (process.env.DATABASE_URL) {
    try {
      const dbStorage = new DatabaseStorage();
      // Test the connection
      await dbStorage.getCars();
      storage = dbStorage;
      console.log("✅ Connected to database storage");
    } catch (error) {
      console.log("❌ Database connection failed, using memory storage:", error);
      storage = new MemStorage();
    }
  } else {
    console.log("🔧 No DATABASE_URL found, using memory storage");
    storage = new MemStorage();
  }
}

// Initialize storage
initializeStorage();

export { storage };