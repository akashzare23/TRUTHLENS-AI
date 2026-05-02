export function getFinalVerdict(
  suspicionScore: number,
  officialEvidenceFound: boolean
) {
  let verdict = "Needs Manual Verification";
  let confidence = 60;
  let riskLevel = "Medium";

  if (officialEvidenceFound && suspicionScore < 35) {
    verdict = "Likely Verified";
    confidence = 88;
    riskLevel = "Low";
  } else if (!officialEvidenceFound && suspicionScore >= 70) {
    verdict = "Suspicious";
    confidence = 84;
    riskLevel = "High";
  } else if (!officialEvidenceFound) {
    verdict = "Unverified";
    confidence = 76;
    riskLevel = "Medium";
  }

  return { verdict, confidence, riskLevel };
}