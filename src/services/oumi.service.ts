import { burnoutAgent } from "../agents/burnout.agent";
import { healthAgent } from "../agents/health.agent";
import { maintainerAgent } from "../agents/maintainer.agent";
import { AnalyzePayload } from "../schemas/analyze.schema";

export const runOumiAgents = async (payload: AnalyzePayload) => {
  return {
    maintainer: maintainerAgent(payload),
    health: healthAgent(payload),
    burnout: burnoutAgent(payload),
  };
};
