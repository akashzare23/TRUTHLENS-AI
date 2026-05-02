import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <nav className="flex justify-between items-center mb-16">
          <h1 className="text-2xl font-bold">TruthLens AI</h1>
          <Link
            href="/analyze"
            className="bg-white text-black px-4 py-2 rounded-xl font-medium"
          >
            Try Now
          </Link>
        </nav>

        <section className="text-center py-24">
          <h2 className="text-5xl font-bold leading-tight mb-6">
            Detect Fake News, Scam Claims & Misinformation in Seconds
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            TruthLens AI combines explainable AI risk analysis with official
            source verification to help users identify suspicious claims.
          </p>

          <div className="flex justify-center gap-4">
            <Link
              href="/analyze"
              className="bg-white text-black px-6 py-3 rounded-2xl font-semibold"
            >
              Analyze Claim
            </Link>
            <a
              href="#features"
              className="border border-gray-500 px-6 py-3 rounded-2xl"
            >
              Learn More
            </a>
          </div>
        </section>

        <section id="features" className="grid md:grid-cols-3 gap-6 py-16">
          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-2">AI Suspicion Analysis</h3>
            <p className="text-gray-400">
              Detect clickbait, emotional manipulation, urgency, and scam-like language.
            </p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-2">Claim Extraction</h3>
            <p className="text-gray-400">
              Automatically identifies the organization, topic, amount, and core claim.
            </p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-2">Official Verification</h3>
            <p className="text-gray-400">
              Cross-checks claims against mapped official websites and trusted digital sources.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
