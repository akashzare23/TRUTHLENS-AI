"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AnalyzePage() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true);

    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    const data = await res.json();
    localStorage.setItem("truthlens_result", JSON.stringify(data));
    router.push("/result");
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Analyze a Claim</h1>
        <p className="text-gray-400 mb-8">
          Paste any news headline, WhatsApp forward, or public claim.
        </p>

        <textarea
          className="w-full h-56 bg-zinc-900 border border-zinc-700 rounded-2xl p-5 text-lg outline-none"
          placeholder="Example: IIT Bombay is giving ₹1 crore scholarship to all students..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="flex flex-wrap gap-3 mt-4 mb-8">
          {[
            "IIT Bombay is giving ₹1 crore scholarship to all students",
            "Indian Railways direct recruitment without exam, pay ₹500 now",
            "VIT Pune has released semester exam schedule",
          ].map((sample) => (
            <button
              key={sample}
              onClick={() => setText(sample)}
              className="bg-zinc-800 px-4 py-2 rounded-xl text-sm"
            >
              {sample}
            </button>
          ))}
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="bg-white text-black px-6 py-3 rounded-2xl font-semibold"
        >
          {loading ? "Analyzing..." : "Verify Claim"}
        </button>
      </div>
    </main>
  );
}