import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCarSchema, insertUserSchema, loginSchema, signupSchema, agencySignupSchema, carListingSchema } from "@shared/schema";
import bcrypt from "bcrypt";
import { generateSitemap } from "./sitemap";

export async function registerRoutes(app: Express): Promise<Server> {
  // User profile routes for Supabase Auth integration
  app.post("/api/auth/profile", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user profile already exists
      const existingUser = await storage.getUser(userData.id);
      if (existingUser) {
        return res.status(409).json({ message: "User profile already exists" });
      }

      // Create user profile in our database
      const user = await storage.createUser(userData);
      
      // Create agency profile if user is an agency
      let agency = null;
      if (userData.role === "agency" && req.body.agencyData) {
        const agencyData = {
          userId: user.id,
          ...req.body.agencyData
        };
        agency = await storage.createAgency(agencyData);
      }

      res.status(201).json({ user, agency });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Failed to create user profile" });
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

  // Get single car by ID
  app.get("/api/cars/:id", async (req, res) => {
    try {
      const car = await storage.getCar(req.params.id);
      if (!car) {
        return res.status(404).json({ message: "Car not found" });
      }
      res.json(car);
    } catch (error) {
      console.error("Error fetching car:", error);
      res.status(500).json({ message: "Failed to fetch car" });
    }
  });

  // Get all cars
  app.get("/api/cars", async (req, res) => {
    try {
      const { userId } = req.query;
      let cars;
      
      if (userId) {
        // Filter cars by user ID if provided
        cars = await storage.getCarsByUserId(userId as string);
      } else {
        // Get all cars if no user filter
        cars = await storage.getCars();
      }
      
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
      
      // Convert string price to number for validation
      const dataToValidate = {
        ...carData,
        price: parseFloat(carData.price),
        year: parseInt(carData.year),
        mileage: parseInt(carData.mileage)
      };
      
      const validatedData = carListingSchema.parse(dataToValidate);
      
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

  // Sitemap route
  app.get("/sitemap.xml", async (req, res) => {
    try {
      const cars = await storage.getCars();
      const sitemap = generateSitemap(cars);
      
      res.set({
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600'
      });
      res.send(sitemap);
    } catch (error) {
      console.error('[sitemap] Error generating sitemap:', error);
      res.status(500).send('Error generating sitemap');
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
