import { query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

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
