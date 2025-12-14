import { Request, Response } from "express";
import { runOumiAgents } from "../services/oumi.service";
import { analyzeSchema } from "../schemas/analyze.schema";

export const analyzePR = async (req: Request, res: Response) => {
  try {
    const parsed = analyzeSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Invalid payload",
        issues: parsed.error.issues.map(i => ({
          path: i.path,
          message: i.message
        }))
      });
    }

    const result = await runOumiAgents(parsed.data);
    return res.json(result);

  } catch (err) {
    console.error("AI Engine crash:", err);
    return res.status(500).json({ error: "Internal AI Engine error" });
  }
};
