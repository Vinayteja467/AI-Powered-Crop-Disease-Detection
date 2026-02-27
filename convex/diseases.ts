import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getAllDiseases = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("diseases").collect();
  },
});

export const getDiseasesByLanguage = query({
  args: { language: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const diseases = await ctx.db.query("diseases").collect();
    
    if (args.language === "telugu") {
      return diseases.map(disease => ({
        ...disease,
        name: disease.nameInTelugu || disease.name,
        symptoms: disease.symptomsInTelugu || disease.symptoms,
        pesticide: disease.pesticideInTelugu || disease.pesticide,
        prevention: disease.preventionInTelugu || disease.prevention,
      }));
    }
    
    return diseases;
  },
});

export const createDisease = mutation({
  args: {
    name: v.string(),
    nameInTelugu: v.optional(v.string()),
    symptoms: v.string(),
    symptomsInTelugu: v.optional(v.string()),
    pesticide: v.string(),
    pesticideInTelugu: v.optional(v.string()),
    prevention: v.string(),
    preventionInTelugu: v.optional(v.string()),
    cropType: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    // Check if user is admin
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!profile || profile.role !== "admin") {
      throw new Error("Admin access required");
    }

    return await ctx.db.insert("diseases", args);
  },
});

export const updateDisease = mutation({
  args: {
    diseaseId: v.id("diseases"),
    name: v.optional(v.string()),
    nameInTelugu: v.optional(v.string()),
    symptoms: v.optional(v.string()),
    symptomsInTelugu: v.optional(v.string()),
    pesticide: v.optional(v.string()),
    pesticideInTelugu: v.optional(v.string()),
    prevention: v.optional(v.string()),
    preventionInTelugu: v.optional(v.string()),
    cropType: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    // Check if user is admin
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!profile || profile.role !== "admin") {
      throw new Error("Admin access required");
    }

    const { diseaseId, ...updates } = args;
    await ctx.db.patch(diseaseId, updates);
    return diseaseId;
  },
});

export const deleteDisease = mutation({
  args: { diseaseId: v.id("diseases") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    // Check if user is admin
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!profile || profile.role !== "admin") {
      throw new Error("Admin access required");
    }

    await ctx.db.delete(args.diseaseId);
    return args.diseaseId;
  },
});
