import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const storeUser = mutation({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) return null;

    const user = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("clerkId"), identity.subject))
      .first();

    if (user) return user;

    return await ctx.db.insert("users", {
      clerkId: identity.subject,
      email: identity.email,
      name: identity.name,
      createdAt: Date.now(),
    });
  },
});

export const createUserIfNotExists = mutation({
  handler: async (ctx) => {
    // Make sure we're server-side
    if (!ctx.auth || !ctx.db) {
      throw new Error(
        "createUserIfNotExists must be called server-side inside a mutation",
      );
    }

    // Get Clerk user identity
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const clerkId = identity.subject;

    // Check if user already exists
    const existing = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
      .unique();

    if (existing) {
      return existing._id; // return existing user's Convex ID
    }

    // Otherwise, create new user
    const userId = await ctx.db.insert("users", {
      clerkId,
      email: identity.email ?? "",
      name: identity.name ?? "",
      createdAt: Date.now(),
    });

    return userId;
  },
});
