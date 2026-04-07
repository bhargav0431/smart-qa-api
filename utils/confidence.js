export const calculateConfidence = (docs) => {
  if (!docs.length) return "low";

  const avgScore = docs.reduce((sum, d) => sum + d.score, 0) / docs.length;

  if (avgScore > 0.4) return "high";
  if (avgScore > 0.2) return "medium";
  return "low";
};
