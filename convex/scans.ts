import { v } from "convex/values";
import { query, mutation, action, internalMutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { internal } from "./_generated/api";

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }
    return await ctx.storage.generateUploadUrl();
  },
});

export const getUserScans = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return [];
    }

    const scans = await ctx.db
      .query("scanHistory")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();

    return Promise.all(
      scans.map(async (scan) => ({
        ...scan,
        imageUrl: await ctx.storage.getUrl(scan.imageId),
      }))
    );
  },
});

export const getUserStats = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return { totalScans: 0, healthyScans: 0, diseasedScans: 0 };
    }

    const scans = await ctx.db
      .query("scanHistory")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const totalScans = scans.length;
    const healthyScans = scans.filter(scan => scan.isHealthy).length;
    const diseasedScans = totalScans - healthyScans;

    return { totalScans, healthyScans, diseasedScans };
  },
});

export const getAllScansForAdmin = query({
  args: {},
  handler: async (ctx) => {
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

    const scans = await ctx.db
      .query("scanHistory")
      .order("desc")
      .take(100);

    return Promise.all(
      scans.map(async (scan) => {
        const user = await ctx.db.get(scan.userId);
        const userProfile = await ctx.db
          .query("profiles")
          .withIndex("by_user", (q) => q.eq("userId", scan.userId))
          .unique();

        return {
          ...scan,
          imageUrl: await ctx.storage.getUrl(scan.imageId),
          userName: userProfile?.name || user?.email || "Unknown",
        };
      })
    );
  },
});

export const processImageScan = action({
  args: {
    imageId: v.id("_storage"),
    cropType: v.string(),
  },
  handler: async (ctx, args): Promise<any> => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    // Simulate AI processing with example predictions
    const mockPredictions = [
      {
        diseaseName: "Bacterial Blight",
        confidence: 0.92,
        severity: "High" as const,
        pesticide: "Copper Oxychloride 50% WP",
        prevention: "Avoid overhead irrigation, use disease-free seeds, crop rotation",
        isHealthy: false,
      },
      {
        diseaseName: "Leaf Spot",
        confidence: 0.87,
        severity: "Medium" as const,
        pesticide: "Mancozeb 75% WP",
        prevention: "Remove infected leaves, improve air circulation, avoid wet foliage",
        isHealthy: false,
      },
      {
        diseaseName: "Healthy Crop",
        confidence: 0.95,
        severity: "Low" as const,
        pesticide: "No treatment needed",
        prevention: "Continue current care practices, regular monitoring",
        isHealthy: true,
      },
    ];

    // Randomly select a prediction for demo purposes
    const prediction = mockPredictions[Math.floor(Math.random() * mockPredictions.length)];

    // Save scan result to database
    const scanId: string = await ctx.runMutation(internal.scans.saveScanResult, {
      userId,
      imageId: args.imageId,
      diseaseName: prediction.diseaseName,
      confidence: prediction.confidence,
      severity: prediction.severity,
      pesticide: prediction.pesticide,
      prevention: prediction.prevention,
      cropType: args.cropType,
      isHealthy: prediction.isHealthy,
    });

    return {
      scanId,
      ...prediction,
    };
  },
});

export const saveScanResult = internalMutation({
  args: {
    userId: v.id("users"),
    imageId: v.id("_storage"),
    diseaseName: v.string(),
    confidence: v.number(),
    severity: v.union(v.literal("Low"), v.literal("Medium"), v.literal("High")),
    pesticide: v.string(),
    prevention: v.string(),
    cropType: v.string(),
    isHealthy: v.boolean(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("scanHistory", args);
  },
});
