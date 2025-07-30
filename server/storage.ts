import { type User, type InsertUser, type Car, type InsertCar } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getCars(): Promise<Car[]>;
  getCar(id: string): Promise<Car | undefined>;
  createCar(car: InsertCar): Promise<Car>;
  updateCar(id: string, car: Partial<InsertCar>): Promise<Car | undefined>;
  deleteCar(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private cars: Map<string, Car>;

  constructor() {
    this.users = new Map();
    this.cars = new Map();
    this.initializeSampleCars();
  }

  private initializeSampleCars() {
    const sampleCars: InsertCar[] = [
      {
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

    sampleCars.forEach(car => {
      this.createCar(car);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCars(): Promise<Car[]> {
    return Array.from(this.cars.values());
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
      features: insertCar.features || []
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
