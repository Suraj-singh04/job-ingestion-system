import { z } from "zod";

export const jobSchema = z.object({
  title: z.string().min(1),
  company: z.string().min(1),
  location: z.string().min(1),
  url: z.url(),
  postedAt: z.string().min(1),
});

export type Job = z.infer<typeof jobSchema>;
