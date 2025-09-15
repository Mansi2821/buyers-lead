import { z } from "zod";

export const buyerSchema = z
  .object({
    fullName: z.string().min(2).max(80),
    email: z.string().email().optional(),
    phone: z.string().regex(/^\d{10,15}$/),
    city: z.enum(["Chandigarh", "Mohali", "Zirakpur", "Panchkula", "Other"]),
    propertyType: z.enum(["Apartment", "Villa", "Plot", "Office", "Retail"]),
    bhk: z.enum(["ONE", "TWO", "THREE", "FOUR", "STUDIO"]).optional(),
    purpose: z.enum(["Buy", "Rent"]),
    budgetMin: z.number().int().optional(),
    budgetMax: z.number().int().optional(),
    timeline: z.enum(["0-3m", "3-6m", ">6m", "Exploring"]),
    source: z.enum(["Website", "Referral", "Walk_in", "Call", "Other"]),
    status: z.enum([
      "New",
      "Qualified",
      "Contacted",
      "Visited",
      "Negotiation",
      "Converted",
      "Dropped",
    ]).optional(),
    notes: z.string().max(1000).optional(),
    tags: z.array(z.string()).optional(),
  })
  .refine(
    (data) =>
      !(data.propertyType === "Apartment" || data.propertyType === "Villa") ||
      data.bhk,
    { message: "BHK required for Apartment or Villa", path: ["bhk"] }
  )
  .refine(
    (data) =>
      !data.budgetMin || !data.budgetMax || data.budgetMax >= data.budgetMin,
    { message: "budgetMax must be >= budgetMin", path: ["budgetMax"] }
  );

export type BuyerInput = z.infer<typeof buyerSchema>;
