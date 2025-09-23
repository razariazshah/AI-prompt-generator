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
        setError(data.error || "Unexpected error from API");
      } else {
        setResult(data.prompt || JSON.stringify(data));
      }
    } catch (err) {
      setError("Network or server error. See console for details.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-gradient-to-br from-slate-50 to-sky-50">
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-2xl w-full">
        <h1 className="text-3xl font-extrabold text-center mb-4 text-sky-700">AI Prompt Specialist</h1>
        <p className="text-center text-sm text-slate-600 mb-6">Type a simple idea and get an ultra-realistic, production-ready AI prompt.</p>

        <textarea
          className="w-full p-4 border rounded-lg mb-4 focus:ring-2 focus:ring-sky-300"
          rows={5}
          placeholder="e.g. luxury car ad, cozy tea shop poster, cinematic model video..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
        />

        <div className="flex gap-3">
          <button
            onClick={generatePrompt}
            disabled={loading || !idea.trim()}
            className="flex-1 bg-sky-600 text-white py-3 rounded-lg font-semibold hover:bg-sky-700 disabled:opacity-60"
          >
            {loading ? "Generating..." : "Generate Ultra Prompt"}
          </button>
          <button
            onClick={() => { setIdea(''); setResult(''); setError(''); }}
            className="px-4 py-3 border rounded-lg"
          >
            Clear
          </button>
        </div>

        {error && <div className="mt-4 text-sm text-red-600">{error}</div>}

        {result && (
          <div className="mt-6 bg-slate-50 border rounded-lg p-4">
            <h2 className="font-semibold mb-2 text-slate-700">Generated Prompt</h2>
            <pre className="whitespace-pre-wrap text-sm text-slate-900">{result}</pre>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className="px-3 py-2 bg-green-600 text-white rounded-md"
              >
                Copy
              </button>
              <button
                onClick={() => alert('You can paste this prompt into MidJourney, Stable Diffusion, Runway, or ChatGPT.')}
                className="px-3 py-2 bg-sky-600 text-white rounded-md"
              >
                How to use
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
