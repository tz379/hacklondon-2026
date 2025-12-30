import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, adminProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { 
  getActiveAnnouncements, 
  getAllAnnouncements, 
  createAnnouncement, 
  updateAnnouncement, 
  deleteAnnouncement 
} from "./db";
import { broadcastAnnouncement } from "./_core/index";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Announcements API
  announcements: router({
    // Public: Get active announcements
    list: publicProcedure.query(async () => {
      return await getActiveAnnouncements();
    }),

    // Admin: Get all announcements (including inactive)
    listAll: adminProcedure.query(async () => {
      return await getAllAnnouncements();
    }),

    // Admin: Create new announcement
    create: adminProcedure
      .input(z.object({
        title: z.string().min(1).max(255),
        content: z.string().min(1),
        type: z.enum(["info", "warning", "success", "urgent"]).default("info"),
      }))
      .mutation(async ({ input, ctx }) => {
        await createAnnouncement({
          title: input.title,
          content: input.content,
          type: input.type,
          authorId: ctx.user.id,
          isActive: true,
        });
        // Broadcast to all connected clients
        const announcements = await getActiveAnnouncements();
        broadcastAnnouncement({ type: "new", announcement: announcements[0] });
        return { success: true };
      }),

    // Admin: Update announcement
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().min(1).max(255).optional(),
        content: z.string().min(1).optional(),
        type: z.enum(["info", "warning", "success", "urgent"]).optional(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateAnnouncement(id, data);
        // Broadcast update to all connected clients
        broadcastAnnouncement({ type: "update", id });
        return { success: true };
      }),

    // Admin: Delete announcement
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteAnnouncement(input.id);
        // Broadcast deletion to all connected clients
        broadcastAnnouncement({ type: "delete", id: input.id });
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
