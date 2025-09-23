import { useState } from "react";

export default function Home() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generatePrompt = async () => {
    setLoading(true);
    setResult("");
    setError("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Unexpected error");
      } else {
        setResult(data.prompt || JSON.stringify(data));
      }
    } catch (err) {
      setError("Network or server error. Check console.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-lg w-full">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
          🚀 AI Prompt Specialist
        </h1>

        <textarea
          className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-blue-500"
          rows={4}
          placeholder="Enter your idea (e.g. luxury car ad, cinematic video, modern website)..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
        />

        <button
          onClick={generatePrompt}
          disabled={loading || !idea}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
        >
          {loading ? "⚡ Generating..." : "Generate Ultra Prompt"}
        </button>

        {error && (
          <div className="mt-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-6 bg-gray-50 border rounded-lg p-4">
            <h2 className="font-semibold mb-2 text-gray-700">Generated Prompt:</h2>
            <pre className="whitespace-pre-wrap text-sm text-gray-900">{result}</pre>
            <button
              className="mt-3 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              onClick={() => navigator.clipboard.writeText(result)}
            >
              📋 Copy Prompt
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
