import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  // User profiles with additional farmer information
  profiles: defineTable({
    userId: v.id("users"),
    name: v.string(),
    phone: v.optional(v.string()),
    role: v.union(v.literal("farmer"), v.literal("admin")),
    language: v.optional(v.string()),
  }).index("by_user", ["userId"]),

  // Disease information database
  diseases: defineTable({
    name: v.string(),
    nameInTelugu: v.optional(v.string()),
    symptoms: v.string(),
    symptomsInTelugu: v.optional(v.string()),
    pesticide: v.string(),
    pesticideInTelugu: v.optional(v.string()),
    prevention: v.string(),
    preventionInTelugu: v.optional(v.string()),
    cropType: v.string(),
  }).index("by_crop", ["cropType"]),

  // Scan history for tracking farmer uploads and results
  scanHistory: defineTable({
    userId: v.id("users"),
    imageId: v.id("_storage"),
    diseaseName: v.string(),
    confidence: v.number(),
    severity: v.union(v.literal("Low"), v.literal("Medium"), v.literal("High")),
    pesticide: v.string(),
    prevention: v.string(),
    cropType: v.string(),
    isHealthy: v.boolean(),
  }).index("by_user", ["userId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
