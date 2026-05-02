export function calculateVendorRisk(input: {
  trustScore: number;
  reportedReviews: number;
  duplicateDocumentSignals: number;
  expiredLicenses: number;
}) {
  const score =
    (100 - input.trustScore) * 0.35 +
    input.reportedReviews * 10 +
    input.duplicateDocumentSignals * 18 +
    input.expiredLicenses * 12;

  if (score >= 60) return { level: "high", score };
  if (score >= 30) return { level: "medium", score };
  return { level: "low", score };
}
