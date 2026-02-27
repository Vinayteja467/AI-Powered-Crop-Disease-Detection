import { v } from "convex/values";
import { query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getAdminStats = query({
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

    // Get total users
    const totalUsers = await ctx.db.query("profiles").collect();
    const farmers = totalUsers.filter(p => p.role === "farmer");

    // Get total scans
    const totalScans = await ctx.db.query("scanHistory").collect();
    const healthyScans = totalScans.filter(scan => scan.isHealthy);
    const diseasedScans = totalScans.filter(scan => !scan.isHealthy);

    // Get total diseases
    const totalDiseases = await ctx.db.query("diseases").collect();

    return {
      totalUsers: totalUsers.length,
      totalFarmers: farmers.length,
      totalScans: totalScans.length,
      healthyScans: healthyScans.length,
      diseasedScans: diseasedScans.length,
      totalDiseases: totalDiseases.length,
    };
  },
});

export const getAllUsers = query({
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

    const profiles = await ctx.db.query("profiles").collect();
    
    return Promise.all(
      profiles.map(async (profile) => {
        const user = await ctx.db.get(profile.userId);
        const userScans = await ctx.db
          .query("scanHistory")
          .withIndex("by_user", (q) => q.eq("userId", profile.userId))
          .collect();

        return {
          ...profile,
          email: user?.email,
          totalScans: userScans.length,
          joinedAt: user?._creationTime,
        };
      })
    );
  },
});
