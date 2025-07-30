import { users, agencies, cars, type InsertUser, type InsertAgency, type InsertCar } from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcrypt";

type SelectUser = typeof users.$inferSelect;
type SelectAgency = typeof agencies.$inferSelect;
type SelectCar = typeof cars.$inferSelect;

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
}

export class MemStorage implements IStorage {
  private users = new Map<string, SelectUser>();
  private agencies = new Map<string, SelectAgency>();
  private cars = new Map<string, SelectCar>();

  constructor() {
    this.initialize();
  }

  async initialize() {
    // Create sample individual user
    const individualUser: InsertUser = {
      email: "user@example.com",
      password: bcrypt.hashSync("password123", 10),
      role: "individual",
      firstName: "John",
      lastName: "Doe",
      phone: "8888-1234"
    };
    const createdUser = await this.createUser(individualUser);

    // Create sample agency user
    const agencyUser: InsertUser = {
      email: "agency@premiummotors.co.cr",
      password: bcrypt.hashSync("password123", 10),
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
        images: ["https://images.unsplash.com/photo-1549924231-f129b911e442?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"],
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
        images: ["https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"],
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
    const id = randomUUID();
    const user: SelectUser = { 
      ...insertUser, 
      id,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async validateUserCredentials(email: string, password: string): Promise<SelectUser | null> {
    const user = await this.getUserByEmail(email);
    if (!user) return null;
    
    const isValid = bcrypt.compareSync(password, user.password);
    return isValid ? user : null;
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
      createdAt: new Date()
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
      createdAt: new Date()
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
}

export const storage = new MemStorage();