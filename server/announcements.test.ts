import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type CookieCall = {
  name: string;
  options: Record<string, unknown>;
};

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): { ctx: TrpcContext; clearedCookies: CookieCall[] } {
  const clearedCookies: CookieCall[] = [];

  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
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
    res: {
      clearCookie: (name: string, options: Record<string, unknown>) => {
        clearedCookies.push({ name, options });
      },
    } as TrpcContext["res"],
  };

  return { ctx, clearedCookies };
}

function createPublicContext(): { ctx: TrpcContext } {
  const ctx: TrpcContext = {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return { ctx };
}

function createRegularUserContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 2,
    openId: "regular-user",
    email: "user@example.com",
    name: "Regular User",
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
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return { ctx };
}

// Mock the database functions
vi.mock("./db", () => ({
  getActiveAnnouncements: vi.fn().mockResolvedValue([
    {
      id: 1,
      title: "Test Announcement",
      content: "Test content",
      type: "info",
      isActive: true,
      authorId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]),
  getAllAnnouncements: vi.fn().mockResolvedValue([
    {
      id: 1,
      title: "Test Announcement",
      content: "Test content",
      type: "info",
      isActive: true,
      authorId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 2,
      title: "Inactive Announcement",
      content: "Inactive content",
      type: "warning",
      isActive: false,
      authorId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]),
  createAnnouncement: vi.fn().mockResolvedValue({ insertId: 3 }),
  updateAnnouncement: vi.fn().mockResolvedValue(undefined),
  deleteAnnouncement: vi.fn().mockResolvedValue(undefined),
}));

// Mock the broadcast function
vi.mock("./_core/index", () => ({
  broadcastAnnouncement: vi.fn(),
}));

describe("announcements.list", () => {
  it("returns active announcements for public users", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.announcements.list();

    expect(result).toHaveLength(1);
    expect(result[0]?.title).toBe("Test Announcement");
    expect(result[0]?.isActive).toBe(true);
  });
});

describe("announcements.listAll", () => {
  it("returns all announcements for admin users", async () => {
    const { ctx } = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.announcements.listAll();

    expect(result).toHaveLength(2);
  });

  it("denies access to regular users", async () => {
    const { ctx } = createRegularUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.announcements.listAll()).rejects.toThrow();
  });
});

describe("announcements.create", () => {
  it("allows admin to create announcements", async () => {
    const { ctx } = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.announcements.create({
      title: "New Announcement",
      content: "New content",
      type: "info",
    });

    expect(result).toEqual({ success: true });
  });

  it("denies creation for regular users", async () => {
    const { ctx } = createRegularUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.announcements.create({
        title: "New Announcement",
        content: "New content",
        type: "info",
      })
    ).rejects.toThrow();
  });
});

describe("announcements.update", () => {
  it("allows admin to update announcements", async () => {
    const { ctx } = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.announcements.update({
      id: 1,
      title: "Updated Title",
    });

    expect(result).toEqual({ success: true });
  });
});

describe("announcements.delete", () => {
  it("allows admin to delete announcements", async () => {
    const { ctx } = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.announcements.delete({ id: 1 });

    expect(result).toEqual({ success: true });
  });
});
