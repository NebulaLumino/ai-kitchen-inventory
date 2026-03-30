"use client";
import { useState } from "react";
export default function KitchenInventoryPage() {
  const [pantry, setPantry] = useState("");
  const [meals, setMeals] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleGenerate = async () => {
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pantry, meals }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3" style={{ color: "hsl(210, 70%, 55%)" }}>AI Kitchen Inventory & Grocery Optimizer</h1>
          <p className="text-gray-400 text-lg">Enter your pantry items and planned meals to generate a smart grocery list organized by store section</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Current Pantry Items (one per line)</label>
              <textarea value={pantry} onChange={(e) => setPantry(e.target.value)} placeholder="e.g. Olive oil, garlic, canned tomatoes, pasta, rice..." rows={5} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Planned Meals This Week (one per line)</label>
              <textarea value={meals} onChange={(e) => setMeals(e.target.value)} placeholder="e.g. Chicken stir-fry, pasta primavera, beef tacos..." rows={5} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 resize-none" />
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50" style={{ backgroundColor: "hsl(210, 70%, 55%)" }}>{loading ? "Optimizing List..." : "Generate Smart Grocery List"}</button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
          <div className="lg:col-span-2">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 min-h-[500px]">
              <h2 className="text-lg font-semibold text-gray-300 mb-4">Smart Grocery List</h2>
              {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: output.replace(/\n/g, "<br>") }} /> : <p className="text-gray-600 italic">Your optimized grocery list will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
