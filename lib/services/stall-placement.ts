export type StallCandidate = {
  id: string;
  zone?: string | null;
  isAccessible: boolean;
  nearbyUtilityCount: number;
  categoryFitScore: number;
  footfallScore: number;
};

export function recommendStalls(candidates: StallCandidate[]) {
  return [...candidates]
    .map((stall) => ({
      ...stall,
      recommendationScore:
        stall.categoryFitScore * 0.35 +
        stall.footfallScore * 0.35 +
        stall.nearbyUtilityCount * 0.15 +
        (stall.isAccessible ? 10 : 0)
    }))
    .sort((a, b) => b.recommendationScore - a.recommendationScore);
}
