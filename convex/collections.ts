import { mutation, query } from "./_generated/server";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import type { Id } from "./_generated/dataModel";
import { v } from "convex/values";

const authValidator = v.object({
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
});

/** Returns the signed-in user's id, or null if signed out / not yet stored. */
async function getUserId(ctx: QueryCtx): Promise<Id<"users"> | null> {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) return null;

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
    .unique();

  return user?._id ?? null;
}

/** Returns the signed-in user's id, creating the user row if needed. */
async function requireUserId(ctx: MutationCtx): Promise<Id<"users">> {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const existing = await ctx.db
    .query("users")
    .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
    .unique();
  if (existing) return existing._id;

  return await ctx.db.insert("users", {
    clerkId: identity.subject,
    email: identity.email,
    name: identity.name,
    imageUrl: identity.pictureUrl,
    createdAt: Date.now(),
  });
}

/** Loads a node and checks that it belongs to the given user. */
async function getOwnedNode(
  ctx: QueryCtx,
  userId: Id<"users">,
  id: Id<"nodes">,
) {
  const node = await ctx.db.get(id);
  if (!node || node.userId !== userId) {
    throw new Error("Not found");
  }
  return node;
}

async function assertValidParent(
  ctx: QueryCtx,
  userId: Id<"users">,
  parentId: Id<"nodes"> | undefined,
) {
  if (!parentId) return;
  const parent = await getOwnedNode(ctx, userId, parentId);
  if (parent.type !== "folder") {
    throw new Error("Parent must be a folder");
  }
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
    const userId = await requireUserId(ctx);
    await assertValidParent(ctx, userId, args.parentId);

    return await ctx.db.insert("nodes", {
      userId,
      name: args.name,
      type: "folder",
      parentId: args.parentId,
      timestamp: Date.now(),
    });
  },
});

/**
 * CREATE REQUEST
 */
export const createRequest = mutation({
  args: {
    name: v.string(),
    method: v.string(),
    parentId: v.optional(v.id("nodes")),
    url: v.string(),
    headers: v.any(),
    body: v.any(),
    timestamp: v.number(),
    auth: v.optional(authValidator),
  },

  handler: async (ctx, args) => {
    const userId = await requireUserId(ctx);
    await assertValidParent(ctx, userId, args.parentId);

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
      auth: args.auth,
    });
  },
});

/**
 * GET USER NODES (folders + requests)
 */
export const getNodes = query({
  handler: async (ctx) => {
    const userId = await getUserId(ctx);
    if (!userId) return [];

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
    auth: v.optional(authValidator),
  },

  handler: async (ctx, { id, ...fields }) => {
    const userId = await requireUserId(ctx);
    await getOwnedNode(ctx, userId, id);

    if (fields.parentId !== undefined) {
      if (fields.parentId === id) {
        throw new Error("A node cannot be its own parent");
      }
      await assertValidParent(ctx, userId, fields.parentId);
    }

    // Only patch fields that were provided (undefined would delete them).
    const patch = Object.fromEntries(
      Object.entries(fields).filter(([, value]) => value !== undefined),
    ) as typeof fields;

    if (Object.keys(patch).length > 0) {
      await ctx.db.patch(id, patch);
    }
    return id;
  },
});

/**
 * LATEST REQUESTS
 */
export const getLatestRequests = query({
  handler: async (ctx) => {
    const userId = await getUserId(ctx);
    if (!userId) return [];

    return await ctx.db
      .query("nodes")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .filter((q) => q.eq(q.field("type"), "request"))
      .order("desc")
      .take(10);
  },
});

async function deleteSubtree(ctx: MutationCtx, id: Id<"nodes">) {
  const children = await ctx.db
    .query("nodes")
    .withIndex("by_parent", (q) => q.eq("parentId", id))
    .collect();

  for (const child of children) {
    await deleteSubtree(ctx, child._id);
  }

  await ctx.db.delete(id);
}

/**
 * DELETE NODE (folders are deleted together with everything inside them)
 */
export const deleteNode = mutation({
  args: {
    id: v.id("nodes"),
  },

  handler: async (ctx, args) => {
    const userId = await requireUserId(ctx);
    await getOwnedNode(ctx, userId, args.id);

    await deleteSubtree(ctx, args.id);

    return { success: true };
  },
});
