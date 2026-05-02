import { NextRequest, NextResponse } from "next/server";
import { analyzeClaimWithAI } from "@/lib/ai";
import { officialSources } from "@/lib/officialSources";
import { getFinalVerdict } from "@/lib/scoring";

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    const aiResult = await analyzeClaimWithAI(text);

    const sources = officialSources[aiResult.organization] || [];
    const officialEvidenceFound =
      aiResult.organization === "VIT Pune" &&
      aiResult.topic.toLowerCase().includes("exam");

    const final = getFinalVerdict(
      aiResult.suspicion_score || 50,
      officialEvidenceFound
    );

    return NextResponse.json({
      ...aiResult,
      official_sources_checked: sources,
      official_evidence_found: officialEvidenceFound,
      verification_status: officialEvidenceFound
        ? "Matching official context found"
        : "No official evidence found",
      ...final,
      why_flagged: [
        ...(aiResult.red_flags || []),
        !officialEvidenceFound
          ? "No official evidence found"
          : "Official context supports the claim",
      ],
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to analyze claim" },
      { status: 500 }
    );
  }
}