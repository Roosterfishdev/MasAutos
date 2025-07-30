import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCarSchema, loginSchema, signupSchema, agencySignupSchema, carListingSchema } from "@shared/schema";
import bcrypt from "bcrypt";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = loginSchema.parse(req.body);
      const user = await storage.validateUserCredentials(email, password);
      
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      // Get agency info if user is an agency
      let agency = null;
      if (user.role === "agency") {
        agency = await storage.getAgencyByUserId(user.id);
      }

      res.json({ 
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone
        },
        agency
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Login failed" });
      }
    }
  });

  app.post("/api/auth/signup", async (req, res) => {
    try {
      const userData = req.body;
      
      // Check if this is an agency signup
      if (userData.role === "agency") {
        const { email, password, role, firstName, lastName, phone, agencyName, address, provincia, canton, contactEmail, contactPhone, whatsapp, website, description } = agencySignupSchema.parse(userData);
        
        // Check if user already exists
        const existingUser = await storage.getUserByEmail(email);
        if (existingUser) {
          return res.status(409).json({ message: "User with this email already exists" });
        }

        // Hash password and create user
        const hashedPassword = bcrypt.hashSync(password, 10);
        const user = await storage.createUser({
          email,
          password: hashedPassword,
          role,
          firstName,
          lastName,
          phone
        });

        // Create agency profile
        const agency = await storage.createAgency({
          userId: user.id,
          name: agencyName,
          address,
          provincia,
          canton,
          contactEmail: contactEmail || email,
          contactPhone: contactPhone || phone,
          whatsapp,
          website,
          description
        });

        res.status(201).json({ 
          user: {
            id: user.id,
            email: user.email,
            role: user.role,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone
          },
          agency
        });
      } else {
        // Individual user signup
        const { email, password, role, firstName, lastName, phone } = signupSchema.parse(userData);
        
        // Check if user already exists
        const existingUser = await storage.getUserByEmail(email);
        if (existingUser) {
          return res.status(409).json({ message: "User with this email already exists" });
        }

        // Hash password and create user
        const hashedPassword = bcrypt.hashSync(password, 10);
        const user = await storage.createUser({
          email,
          password: hashedPassword,
          role,
          firstName,
          lastName,
          phone
        });

        res.status(201).json({ 
          user: {
            id: user.id,
            email: user.email,
            role: user.role,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone
          }
        });
      }
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Signup failed" });
      }
    }
  });

  // Get current user profile
  app.get("/api/auth/profile/:userId", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      let agency = null;
      if (user.role === "agency") {
        agency = await storage.getAgencyByUserId(user.id);
      }

      res.json({ 
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone
        },
        agency
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  // Get all cars
  app.get("/api/cars", async (req, res) => {
    try {
      const cars = await storage.getCars();
      res.json(cars);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cars" });
    }
  });

  // Get single car
  app.get("/api/cars/:id", async (req, res) => {
    try {
      const car = await storage.getCar(req.params.id);
      if (!car) {
        return res.status(404).json({ message: "Car not found" });
      }
      res.json(car);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch car" });
    }
  });

  // Create new car
  app.post("/api/cars", async (req, res) => {
    try {
      const { userId, ...carData } = req.body;
      
      if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
      }
      
      const validatedData = carListingSchema.parse(carData);
      
      const car = await storage.createCar({
        ...validatedData,
        userId,
        price: validatedData.price.toString()
      });
      
      res.status(201).json(car);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Failed to create car" });
      }
    }
  });

  // Update car
  app.patch("/api/cars/:id", async (req, res) => {
    try {
      const partialData = insertCarSchema.partial().parse(req.body);
      const car = await storage.updateCar(req.params.id, partialData);
      if (!car) {
        return res.status(404).json({ message: "Car not found" });
      }
      res.json(car);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Failed to update car" });
      }
    }
  });

  // Delete car
  app.delete("/api/cars/:id", async (req, res) => {
    try {
      const success = await storage.deleteCar(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Car not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete car" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
