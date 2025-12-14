import { z } from "zod";

export const analyzeSchema = z.object({
  prNumber: z.coerce.number(),
  repo: z.string(),

  title: z.string().optional(),
  author: z.string().optional(),
  additions: z.coerce.number().optional(),
  deletions: z.coerce.number().optional(),
  changedFiles: z.coerce.number().optional(),
});

export type AnalyzePayload = z.infer<typeof analyzeSchema>;
