import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.optional(v.string()),
    name: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_clerkId", ["clerkId"]),

  requests: defineTable({
    userId: v.id("users"),
    name: v.string(),
    method: v.string(),
    url: v.string(),
    headers: v.any(),
    body: v.any(),
    timestamp: v.number(),
  }).index("by_user", ["userId"]),

  nodes: defineTable({
    userId: v.id("users"),
    name: v.string(),
    type: v.union(v.literal("folder"), v.literal("request")),
    method: v.optional(v.string()),
    parentId: v.optional(v.id("nodes")),
    url: v.optional(v.string()),
    headers: v.optional(v.any()),
    body: v.optional(v.any()),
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
  })
    .index("by_parent", ["parentId"])
    .index("by_user", ["userId"]),
});
