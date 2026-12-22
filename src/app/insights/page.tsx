import { useState, useEffect } from "react";

export default function InsightsPage() {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getAiInsight = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/nvidia?prompt=Give+me+insights+about+digital+banking+trends+for+2024`, {
        cache: "no-store",
      });
      const data = await res.json();
      setAiInsight(data.response || data.error || "No response from AI");
    } catch (error) {
      setAiInsight("Error fetching AI insight");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">AI Financial Insights</h1>
        
        <div className="bg-white/50 backdrop-blur-lg rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-medium text-gray-200 mb-4">AI-Powered Analysis</h2>
          {loading ? (
            <p className="text-gray-400">Generating insights...</p>
          ) : aiInsight ? (
            <p className="text-gray-300 line-height-relaxed">{aiInsight}</p>
          ) : (
            <p className="text-gray-400">Click below to generate AI insight</p>
          )}
        </div>

        <div className="flex gap-3 justify-center">
          <button
            onClick={getAiInsight}
            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-medium hover:bg-indigo-500 transition-shadow shadow-lg shadow-indigo-200/20"
            disabled={loading}
          >
            {loading ? "Generating..." : "Get AI Insight"}
          </button>
        </div>
      </div>
    </div>
  );
}