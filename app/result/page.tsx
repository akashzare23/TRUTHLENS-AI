"use client";

import { useEffect, useState } from "react";

export default function ResultPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("truthlens_result");

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setData(parsed);
      } catch {
        setData(null);
      }
    }
  }, []);

  if (!data) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <p>No result found.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h1 className="text-3xl font-bold mb-3">Final Verdict</h1>
          <div className="flex flex-wrap gap-4 items-center">
            <span className="bg-white text-black px-4 py-2 rounded-xl font-semibold">
              {data.verdict}
            </span>
            <span className="text-lg">Confidence: {data.confidence}%</span>
            <span className="text-lg">Risk: {data.riskLevel}</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h2 className="text-2xl font-semibold mb-4">AI Analysis</h2>
            <p><strong>Organization:</strong> {data.organization}</p>
            <p><strong>Topic:</strong> {data.topic}</p>
            <p><strong>Amount:</strong> {data.amount}</p>
            <p><strong>Clickbait:</strong> {data.clickbait_level}</p>
            <p><strong>Emotional Manipulation:</strong> {data.emotional_manipulation}</p>
            <p><strong>Source Reliability:</strong> {data.source_reliability}</p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h2 className="text-2xl font-semibold mb-4">Official Verification</h2>
            <p><strong>Status:</strong> {data.verification_status}</p>
            <p><strong>Evidence Found:</strong> {data.official_evidence_found ? "Yes" : "No"}</p>

            <div className="mt-4">
              <strong>Sources Checked:</strong>
              <ul className="list-disc pl-5 mt-2 text-gray-300">
                {data.official_sources_checked?.length > 0 ? (
                  data.official_sources_checked.map((src: string, index: number) => (
                    <li key={index}>{src}</li>
                  ))
                ) : (
                  <li>No mapped official source found</li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-2xl font-semibold mb-4">Why Flagged?</h2>
          <ul className="list-disc pl-5 text-gray-300 space-y-2">
            {data.why_flagged?.length > 0 ? (
              data.why_flagged.map((flag: string, i: number) => (
                <li key={i}>{flag}</li>
              ))
            ) : (
              <li>No specific red flags found</li>
            )}
          </ul>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-2xl font-semibold mb-4">Explanation</h2>
          <p className="text-gray-300 mb-4">{data.explanation}</p>

          <h3 className="text-xl font-semibold mb-2">Marathi Summary</h3>
          <p className="text-gray-300">{data.marathi_summary}</p>
        </div>

        <div className="bg-yellow-900/20 border border-yellow-700 p-5 rounded-2xl text-yellow-200">
          TruthLens AI provides early verification signals and official-source
          checks. It should be used as an assistive trust tool, not a final
          fact-check authority.
        </div>
      </div>
    </main>
  );
}