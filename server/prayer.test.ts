import { describe, expect, it, beforeEach, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(userId: number = 1): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: userId,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return { ctx };
}

describe("prayer router", () => {
  describe("prayer.create", () => {
    it("should create a prayer request with valid input", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.prayer.create({
        category: "fe",
        title: "Força na fé",
        description: "Preciso de força para continuar acreditando",
      });

      expect(result).toBeDefined();
    });

    it("should reject prayer creation with invalid category", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.prayer.create({
          category: "invalid" as any,
          title: "Test",
          description: "Test description",
        })
      ).rejects.toThrow();
    });

    it("should reject prayer creation with empty title", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.prayer.create({
          category: "fe",
          title: "",
          description: "Test description",
        })
      ).rejects.toThrow();
    });

    it("should reject prayer creation with empty description", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.prayer.create({
          category: "fe",
          title: "Test Title",
          description: "",
        })
      ).rejects.toThrow();
    });
  });

  describe("prayer.getById", () => {
    it("should return null for non-existent prayer", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.prayer.getById({ id: 99999 });
      expect(result).toBeUndefined();
    });
  });

  describe("prayer.getUserRequests", () => {
    it("should require authentication", async () => {
      const ctx: TrpcContext = {
        user: null,
        req: {
          protocol: "https",
          headers: {},
        } as TrpcContext["req"],
        res: {} as TrpcContext["res"],
      };

      const caller = appRouter.createCaller(ctx);

      await expect(caller.prayer.getUserRequests()).rejects.toThrow();
    });
  });

  describe("prayer categories", () => {
    it("should accept all valid categories", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const categories = [
        "saude",
        "relacionamentos",
        "trabalho",
        "financas",
        "fe",
        "familia",
        "emocional",
        "outro",
      ];

      for (const category of categories) {
        const result = await caller.prayer.create({
          category: category as any,
          title: `Test ${category}`,
          description: "Test description",
        });

        expect(result).toBeDefined();
      }
    });
  });
});
