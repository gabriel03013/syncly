import { z } from "zod";

// Shared User Schema
export const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2),
  email: z.string().email(),
  createdAt: z.date(),
});

export type User = z.infer<typeof UserSchema>;

// Shared Meeting / Agreement Schema
export const MeetingSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1),
  description: z.string().optional(),
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
  participants: z.array(z.string().email()),
});

export type Meeting = z.infer<typeof MeetingSchema>;
