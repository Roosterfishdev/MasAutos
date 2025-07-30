import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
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
  make: text("make").notNull(),
  model: text("model").notNull(),
  year: integer("year").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  mileage: integer("mileage").notNull(),
  transmission: text("transmission").notNull(),
  imageUrl: text("image_url").notNull(),
  status: text("status").notNull().default("available"), // available, sold, pending
  features: text("features").array().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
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
  contactEmail: z.string().email().optional(),
  contactPhone: z.string().optional(),
  whatsapp: z.string().optional(), // WhatsApp number
  website: z.string().url().optional(),
  description: z.string().optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertAgency = z.infer<typeof insertAgencySchema>;
export type Agency = typeof agencies.$inferSelect;
export type InsertCar = z.infer<typeof insertCarSchema>;
export type Car = typeof cars.$inferSelect;
export type LoginData = z.infer<typeof loginSchema>;
export type SignupData = z.infer<typeof signupSchema>;
export type AgencySignupData = z.infer<typeof agencySignupSchema>;
