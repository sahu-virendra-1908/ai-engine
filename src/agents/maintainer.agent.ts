export const maintainerAgent = (data: any) => {
  return {
    summary: `PR #${data.prNumber} modifies core logic`,
    riskLevel: "Medium",
    suggestions: [
      "Add unit tests",
      "Improve function naming"
    ]
  };
};
