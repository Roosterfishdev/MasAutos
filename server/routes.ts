import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCarSchema, insertUserSchema, loginSchema, signupSchema, agencySignupSchema, carListingSchema, insertLikeSchema } from "@shared/schema";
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

  // Get single car by ID (supports both full UUID and short ID from slug)
  app.get("/api/cars/:id", async (req, res) => {
    try {
      const searchId = req.params.id;
      let car;
      
      // First try to find by full ID
      car = await storage.getCar(searchId);
      
      // If not found and the ID looks like a short ID (8 chars), search by prefix
      if (!car && searchId.length === 8) {
        const allCars = await storage.getCars();
        car = allCars.find(c => c.id.startsWith(searchId));
      }
      
      if (!car) {
        return res.status(404).json({ message: "Car not found" });
      }
      res.json(car);
    } catch (error) {
      console.error("Error fetching car:", error);
      res.status(500).json({ message: "Failed to fetch car" });
    }
  });

  // Get all cars with filtering
  app.get("/api/cars", async (req, res) => {
    try {
      const {
        userId,
        search,
        make,
        model,
        minPrice,
        maxPrice,
        minMileage,
        maxMileage,
        minYear,
        maxYear,
        bodyStyle,
        fuelType,
        transmission,
        condition,
        features,
        status,
        page = "1",
        limit = "50"
      } = req.query;

      let cars;
      
      if (userId) {
        // Filter cars by user ID if provided
        cars = await storage.getCarsByUserId(userId as string);
      } else {
        // Get all cars if no user filter
        cars = await storage.getCars();
      }
      
      // Apply filters
      if (search) {
        const searchTerm = search.toString().toLowerCase();
        cars = cars.filter(car => 
          car.make.toLowerCase().includes(searchTerm) ||
          car.model.toLowerCase().includes(searchTerm) ||
          car.description?.toLowerCase().includes(searchTerm)
        );
      }

      if (make) {
        cars = cars.filter(car => car.make.toLowerCase() === make.toString().toLowerCase());
      }

      if (model) {
        cars = cars.filter(car => car.model.toLowerCase() === model.toString().toLowerCase());
      }

      if (minPrice) {
        const min = parseFloat(minPrice.toString());
        cars = cars.filter(car => parseFloat(car.price) >= min);
      }

      if (maxPrice) {
        const max = parseFloat(maxPrice.toString());
        cars = cars.filter(car => parseFloat(car.price) <= max);
      }

      if (minMileage) {
        const min = parseInt(minMileage.toString());
        cars = cars.filter(car => car.mileage >= min);
      }

      if (maxMileage) {
        const max = parseInt(maxMileage.toString());
        cars = cars.filter(car => car.mileage <= max);
      }

      if (minYear) {
        const min = parseInt(minYear.toString());
        cars = cars.filter(car => car.year >= min);
      }

      if (maxYear) {
        const max = parseInt(maxYear.toString());
        cars = cars.filter(car => car.year <= max);
      }

      if (bodyStyle) {
        cars = cars.filter(car => car.type === bodyStyle.toString());
      }

      if (fuelType) {
        cars = cars.filter(car => car.fuelType === fuelType.toString());
      }

      if (transmission) {
        cars = cars.filter(car => car.transmission === transmission.toString());
      }

      if (condition) {
        cars = cars.filter(car => car.condition === condition.toString());
      }

      if (features) {
        const featuresArray = features.toString().split(',');
        cars = cars.filter(car => {
          const carFeatures = car.features || [];
          return featuresArray.every(feature => 
            carFeatures.some(carFeature => 
              carFeature.toLowerCase().includes(feature.toLowerCase())
            )
          );
        });
      }

      if (status) {
        cars = cars.filter(car => car.status === status.toString());
      }

      // Apply pagination
      const pageNum = parseInt(page.toString());
      const limitNum = parseInt(limit.toString());
      const startIndex = (pageNum - 1) * limitNum;
      const endIndex = startIndex + limitNum;
      const paginatedCars = cars.slice(startIndex, endIndex);

      res.json(paginatedCars);
    } catch (error) {
      console.error("Error fetching cars:", error);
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

  // Currency conversion endpoint
  app.get("/api/currency/convert", async (req, res) => {
    try {
      const { amount, from, to } = req.query;
      
      if (!amount || !from || !to) {
        return res.status(400).json({ message: "Missing required parameters: amount, from, to" });
      }
      
      const numAmount = parseFloat(amount as string);
      if (isNaN(numAmount)) {
        return res.status(400).json({ message: "Invalid amount" });
      }
      
      if (from === to) {
        return res.json({ convertedAmount: numAmount, rate: 1 });
      }
      
      // Get exchange rate from FreeCurrencyAPI
      const response = await fetch(
        `https://api.freecurrencyapi.com/v1/latest?apikey=${process.env.FREECURRENCY_API_KEY}&currencies=CRC&base_currency=USD`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch exchange rate');
      }
      
      const data = await response.json();
      const usdToCrcRate = data.data.CRC;
      
      let convertedAmount: number;
      let rate: number;
      
      if (from === 'USD' && to === 'CRC') {
        convertedAmount = numAmount * usdToCrcRate;
        rate = usdToCrcRate;
      } else if (from === 'CRC' && to === 'USD') {
        convertedAmount = numAmount / usdToCrcRate;
        rate = 1 / usdToCrcRate;
      } else {
        return res.status(400).json({ message: "Unsupported currency pair" });
      }
      
      res.json({ convertedAmount, rate });
    } catch (error) {
      console.error('Currency conversion error:', error);
      // Fallback rates if API fails
      const fallbackRate = 520; // Approximate USD to CRC rate
      const numAmount = parseFloat(req.query.amount as string);
      
      let convertedAmount: number;
      if (req.query.from === 'USD' && req.query.to === 'CRC') {
        convertedAmount = numAmount * fallbackRate;
      } else {
        convertedAmount = numAmount / fallbackRate;
      }
      
      res.json({ 
        convertedAmount, 
        rate: req.query.from === 'USD' ? fallbackRate : 1/fallbackRate,
        fallback: true 
      });
    }
  });

  // Likes routes
  app.get("/api/likes/user/:userId", async (req, res) => {
    try {
      const likes = await storage.getLikesByUserId(req.params.userId);
      res.json(likes);
    } catch (error) {
      res.status(500).json({ message: "Failed to get likes" });
    }
  });

  app.post("/api/likes", async (req, res) => {
    try {
      const { carId } = req.body;
      
      // Extract user ID from session or authorization header
      // For now, we'll accept it in the body or header
      const userId = req.body.userId || req.headers['x-user-id'];
      
      if (!userId) {
        return res.status(401).json({ message: "User ID required" });
      }

      // Check if like already exists
      const existingLike = await storage.getLike(userId, carId);
      if (existingLike) {
        return res.status(409).json({ message: "Car already liked" });
      }

      const likeData = insertLikeSchema.parse({ userId, carId });
      const like = await storage.createLike(likeData);
      res.status(201).json(like);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Failed to create like" });
      }
    }
  });

  app.delete("/api/likes/:carId", async (req, res) => {
    try {
      const { carId } = req.params;
      
      // Extract user ID from session or authorization header
      const userId = req.body.userId || req.headers['x-user-id'];
      
      if (!userId) {
        return res.status(401).json({ message: "User ID required" });
      }

      const success = await storage.deleteLike(userId, carId);
      if (!success) {
        return res.status(404).json({ message: "Like not found" });
      }

      res.json({ message: "Like removed successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to remove like" });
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
