import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey(), // This will be the Supabase Auth user ID
  email: text("email").notNull().unique(),
  role: text("role").notNull(), // 'individual' | 'agency'
  firstName: text("first_name"),
  lastName: text("last_name"),
  phone: text("phone"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const agencies = pgTable("agencies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  logoUrl: text("logo_url"),
  address: text("address"),
  provincia: text("provincia"), // Costa Rica province
  canton: text("canton"), // Costa Rica canton
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  whatsapp: text("whatsapp"), // WhatsApp number for Costa Rica
  website: text("website"),
  description: text("description"),
  isTrialActive: boolean("is_trial_active").default(true),
  trialEndsAt: timestamp("trial_ends_at").default(sql`NOW() + INTERVAL '30 days'`),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cars = pgTable("cars", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  make: text("make").notNull(),
  model: text("model").notNull(),
  year: integer("year").notNull(),
  mileage: integer("mileage").notNull(),
  condition: text("condition").notNull(), // new, like new, used, damaged
  price: decimal("price", { precision: 12, scale: 2 }).notNull(),
  currency: text("currency").notNull().default("CRC"), // CRC or USD
  description: text("description"),
  type: text("type").notNull(), // suv, small suv, pickup 4x4, etc.
  acceptsTrade: boolean("accepts_trade").default(false),
  fuelType: text("fuel_type").notNull(), // hybrid, gas, diesel, electric
  plateNumber: text("plate_number"), // Vehicle plate number
  transmission: text("transmission"), // manual, automatic
  engineSize: text("engine_size"), // e.g., "2000cc", "1.6L"
  numberOfPassengers: integer("number_of_passengers"), // Number of passengers
  exteriorColor: text("exterior_color"), // exterior color
  interiorColor: text("interior_color"), // interior color
  images: text("images").array().default([]), // Array of image URLs
  videos: text("videos").array().default([]), // Array of video URLs
  features: text("features").array().default([]), // Array of car features
  status: text("status").notNull().default("available"), // available, sold, pending
  createdAt: timestamp("created_at").defaultNow(),
});

export const likes = pgTable("likes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  carId: varchar("car_id").notNull().references(() => cars.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  createdAt: true,
});

export const insertAgencySchema = createInsertSchema(agencies).omit({
  id: true,
  createdAt: true,
  isTrialActive: true,
  trialEndsAt: true,
});

export const insertCarSchema = createInsertSchema(cars).omit({
  id: true,
  createdAt: true,
});

export const insertLikeSchema = createInsertSchema(likes).omit({
  id: true,
  createdAt: true,
});

export const carListingSchema = z.object({
  title: z.string().min(1, "Title is required"),
  make: z.string().min(1, "Make is required"),
  model: z.string().min(1, "Model is required"),
  year: z.number().min(1900).max(new Date().getFullYear() + 1),
  mileage: z.number().min(0),
  condition: z.enum(["damaged", "regular", "good", "very good", "excellent", "like new"]),
  price: z.number().min(0),
  currency: z.enum(["CRC", "USD"]).default("CRC"),
  description: z.string().optional(),
  type: z.enum(["suv", "small suv", "pickup 4x4", "pickup 4x2", "hatchback", "crossover", "convertible", "sedan", "van", "coupe"]),
  acceptsTrade: z.boolean().default(false),
  fuelType: z.enum(["hybrid", "gas", "diesel", "electric"]),
  images: z.array(z.string()).default([]),
  videos: z.array(z.string()).default([]),
  features: z.array(z.string()).default([]),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["individual", "agency"]),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().optional(),
});

export const agencySignupSchema = signupSchema.extend({
  agencyName: z.string().min(1),
  address: z.string().optional(),
  provincia: z.string().optional(), // Costa Rica province
  canton: z.string().optional(), // Costa Rica canton
  contactEmail: z.string().email().optional().or(z.literal("")),
  contactPhone: z.string().optional(),
  whatsapp: z.string().optional(), // WhatsApp number
  website: z.string().url().optional().or(z.literal("")),
  description: z.string().optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertAgency = z.infer<typeof insertAgencySchema>;
export type Agency = typeof agencies.$inferSelect;
export type InsertCar = z.infer<typeof insertCarSchema>;
export type Car = typeof cars.$inferSelect;
export type InsertLike = z.infer<typeof insertLikeSchema>;
export type Like = typeof likes.$inferSelect;
export type LoginData = z.infer<typeof loginSchema>;
export type SignupData = z.infer<typeof signupSchema>;
export type AgencySignupData = z.infer<typeof agencySignupSchema>;
