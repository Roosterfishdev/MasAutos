import { type User, type InsertUser, type Car, type InsertCar, type Agency, type InsertAgency } from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcrypt";

export interface IStorage {
  // User management
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  validateUserCredentials(email: string, password: string): Promise<User | null>;
  
  // Agency management
  getAgency(id: string): Promise<Agency | undefined>;
  getAgencyByUserId(userId: string): Promise<Agency | undefined>;
  createAgency(agency: InsertAgency): Promise<Agency>;
  updateAgency(id: string, agency: Partial<InsertAgency>): Promise<Agency | undefined>;
  
  // Car management
  getCars(): Promise<Car[]>;
  getCarsByUserId(userId: string): Promise<Car[]>;
  getCar(id: string): Promise<Car | undefined>;
  createCar(car: InsertCar): Promise<Car>;
  updateCar(id: string, car: Partial<InsertCar>): Promise<Car | undefined>;
  deleteCar(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private cars: Map<string, Car>;
  private agencies: Map<string, Agency>;

  constructor() {
    this.users = new Map();
    this.cars = new Map();
    this.agencies = new Map();
    this.initializeSampleData();
  }

  private async initializeSampleData() {
    // Create sample users
    const sampleUser: InsertUser = {
      email: "demo@example.com",
      password: bcrypt.hashSync("password123", 10),
      role: "individual",
      firstName: "Demo",
      lastName: "User",
      phone: "555-0123"
    };
    await this.createUser(sampleUser);

    const agencyUser: InsertUser = {
      email: "agency@example.com", 
      password: bcrypt.hashSync("password123", 10),
      role: "agency",
      firstName: "Agency",
      lastName: "Owner",
      phone: "555-0456"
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

    // Get the first user ID for sample cars
    const firstUser = Array.from(this.users.values())[0];
    const userId = firstUser ? firstUser.id : randomUUID();

    const sampleCars: InsertCar[] = [
      {
        userId,
        make: "BMW",
        model: "3 Series",
        year: 2022,
        price: "34999.00",
        mileage: 24500,
        transmission: "Automatic",
        imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        status: "available",
        features: ["Certified", "Leather Seats", "Navigation"]
      },
      {
        make: "Toyota",
        model: "Camry",
        year: 2021,
        price: "28495.00",
        mileage: 18200,
        transmission: "Automatic",
        imageUrl: "https://images.unsplash.com/photo-1549924231-f129b911e442?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        status: "available",
        features: ["Popular", "Hybrid", "Backup Camera"]
      },
      {
        make: "Honda",
        model: "Civic",
        year: 2020,
        price: "22750.00",
        mileage: 31800,
        transmission: "Manual",
        imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        status: "available",
        features: ["Great Deal", "Manual Transmission", "Sport Package"]
      },
      {
        make: "Ford",
        model: "F-150",
        year: 2023,
        price: "45999.00",
        mileage: 12500,
        transmission: "Automatic",
        imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        status: "available",
        features: ["New", "4WD", "Tow Package"]
      },
      {
        make: "Audi",
        model: "A4",
        year: 2021,
        price: "38750.00",
        mileage: 22100,
        transmission: "Automatic",
        imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        status: "available",
        features: ["Luxury", "Quattro AWD", "Premium Sound"]
      },
      {
        make: "Tesla",
        model: "Model 3",
        year: 2022,
        price: "42900.00",
        mileage: 15750,
        transmission: "Electric",
        imageUrl: "https://images.unsplash.com/photo-1536431311719-398b6704d4cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        status: "available",
        features: ["Electric", "Autopilot", "Supercharging"]
      },
      {
        make: "Subaru",
        model: "Outback",
        year: 2020,
        price: "26850.00",
        mileage: 34200,
        transmission: "CVT",
        imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        status: "available",
        features: ["AWD", "EyeSight Safety", "Roof Rails"]
      },
      {
        make: "Chevrolet",
        model: "Silverado",
        year: 2019,
        price: "32400.00",
        mileage: 45600,
        transmission: "Automatic",
        imageUrl: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        status: "available",
        features: ["4WD", "Crew Cab", "Tow Package"]
      }
    ];

    // Add userId to all sample cars and create them
    for (const carData of sampleCars) {
      if (!carData.userId) {
        carData.userId = userId;
      }
      await this.createCar(carData);
    }
  }

  // User management methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async validateUserCredentials(email: string, password: string): Promise<User | null> {
    const user = await this.getUserByEmail(email);
    if (!user) return null;
    
    const isValid = bcrypt.compareSync(password, user.password);
    return isValid ? user : null;
  }

  // Agency management methods
  async getAgency(id: string): Promise<Agency | undefined> {
    return this.agencies.get(id);
  }

  async getAgencyByUserId(userId: string): Promise<Agency | undefined> {
    return Array.from(this.agencies.values()).find(
      (agency) => agency.userId === userId,
    );
  }

  async createAgency(insertAgency: InsertAgency): Promise<Agency> {
    const id = randomUUID();
    const agency: Agency = { 
      ...insertAgency, 
      id,
      isTrialActive: true,
      trialEndsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      createdAt: new Date()
    };
    this.agencies.set(id, agency);
    return agency;
  }

  async updateAgency(id: string, updateData: Partial<InsertAgency>): Promise<Agency | undefined> {
    const agency = this.agencies.get(id);
    if (!agency) return undefined;
    
    const updatedAgency = { ...agency, ...updateData };
    this.agencies.set(id, updatedAgency);
    return updatedAgency;
  }

  // Car management methods
  async getCars(): Promise<Car[]> {
    return Array.from(this.cars.values());
  }

  async getCarsByUserId(userId: string): Promise<Car[]> {
    return Array.from(this.cars.values()).filter(
      (car) => car.userId === userId,
    );
  }

  async getCar(id: string): Promise<Car | undefined> {
    return this.cars.get(id);
  }

  async createCar(insertCar: InsertCar): Promise<Car> {
    const id = randomUUID();
    const car: Car = { 
      ...insertCar, 
      id,
      status: insertCar.status || "available",
      features: insertCar.features || [],
      createdAt: new Date()
    };
    this.cars.set(id, car);
    return car;
  }

  async updateCar(id: string, updateData: Partial<InsertCar>): Promise<Car | undefined> {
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
