// import { getOrCreateUser } from "@/helper/convex";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export async function getOrCreateUser(ctx: any) {
  // ctx must come from a mutation or query!
  const identity = await ctx.auth.getUserIdentity();

  // if (!identity) throw new Error("Not authenticated");
  if (!identity) return null;

  const clerkId = identity.subject;

  const existing = await ctx.db
    .query("users")
    .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
    .unique();

  if (existing) return existing._id;

  return null;
}

/**
 * CREATE FOLDER
 */
export const createFolder = mutation({
  args: {
    name: v.string(),
    parentId: v.optional(v.id("nodes")),
  },
  handler: async (ctx, args) => {
    const userId = await getOrCreateUser(ctx);

    return await ctx.db.insert("nodes", {
      userId,
      name: args.name,
      type: "folder",
      parentId: args.parentId,
    });
  },
});

/**
 * CREATE OR UPDATE REQUEST
 */
export const createRequest = mutation({
  args: {
    id: v.optional(v.id("nodes")),
    name: v.string(),
    method: v.string(),
    parentId: v.optional(v.id("nodes")),
    url: v.string(),
    headers: v.any(),
    body: v.any(),
    timestamp: v.number(),
  },

  handler: async (ctx, args) => {
    const userId = await getOrCreateUser(ctx);

    // CREATE
    return await ctx.db.insert("nodes", {
      userId,
      name: args.name,
      type: "request",
      method: args.method,
      parentId: args.parentId,
      url: args.url,
      headers: args.headers,
      body: args.body,
      timestamp: args.timestamp,
    });
  },
});

/**
 * GET USER NODES
 */
export const getNodes = query({
  handler: async (ctx) => {
    const userId = await getOrCreateUser(ctx);

    return await ctx.db
      .query("nodes")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();
  },
});

/**
 * UPDATE NODE
 */
export const updateNode = mutation({
  args: {
    id: v.id("nodes"),
    name: v.optional(v.string()),
    url: v.optional(v.string()),
    method: v.optional(v.string()),
    headers: v.optional(v.any()),
    body: v.optional(v.any()),
    parentId: v.optional(v.id("nodes")),
    timestamp: v.optional(v.number()),
    description: v.optional(v.string()),
    auth: v.optional(
      v.object({
        type: v.union(
          v.literal("none"),
          v.literal("basic"),
          v.literal("bearer"),
          v.literal("oauth2"),
        ),
        token: v.optional(v.string()),
        username: v.optional(v.string()),
        password: v.optional(v.string()),
        clientId: v.optional(v.string()),
        clientSecret: v.optional(v.string()),
        tokenUrl: v.optional(v.string()),
      }),
    ),
    type: v.optional(v.string()),
  },

  handler: async (ctx, args) => {
    const userId = await getOrCreateUser(ctx);

    const node = await ctx.db.get(args.id);

    if (!node || node.userId !== userId) {
      throw new Error("Unauthorized");
    }

    const updateData: Record<string, any> = {};

    for (const key in args) {
      if (key !== "id" && args[key as keyof typeof args] !== undefined) {
        updateData[key] = args[key as keyof typeof args];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return args.id;
    }

    await ctx.db.patch(args.id, updateData);
    return args.id;
  },
});

/**
 * LATEST REQUESTS
 */
export const getLatestRequests = query({
  handler: async (ctx) => {
    const userId = await getOrCreateUser(ctx);

    console.log(userId, "Users");

    return await ctx.db
      .query("nodes")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .filter((q) => q.eq(q.field("type"), "request"))
      .order("desc")
      .take(10);
  },
});

/**
 * DELETE NODE
 */
export const deleteNode = mutation({
  args: {
    id: v.id("nodes"),
  },

  handler: async (ctx, args) => {
    const userId = await getOrCreateUser(ctx);

    const node = await ctx.db.get(args.id);

    if (!node || node.userId !== userId) {
      throw new Error("Unauthorized");
    }

    await ctx.db.delete(args.id);

    return { success: true };
  },
});
