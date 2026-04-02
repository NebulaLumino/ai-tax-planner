"use client";
import { useState } from "react";

const INCOME_TYPES = ["W-2 Employee", "Self-Employed / Freelance", "Business Owner", "Investor / Capital Gains", "Retired / Pension", "Mixed Income"];
const FILING_STATUSES = ["Single", "Married Filing Jointly", "Married Filing Separately", "Head of Household", "Qualifying Widow(er)"];
const COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "India", "Other"];

export default function TaxPlannerPage() {
  const [incomeType, setIncomeType] = useState("");
  const [filingStatus, setFilingStatus] = useState("");
  const [country, setCountry] = useState("United States");
  const [lifeChanges, setLifeChanges] = useState("");
  const [deductions, setDeductions] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ incomeType, filingStatus, country, lifeChanges, deductions }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-green-500/20 bg-black/20">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center text-xl">🏛️</div>
            <h1 className="text-3xl font-bold tracking-tight">AI Tax Planning & Deduction Finder</h1>
          </div>
          <p className="text-gray-400 text-sm">Identify deductions, analyze tax brackets, estimate savings, and get answers to your tax questions.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Income Type</label>
              <select value={incomeType} onChange={(e) => setIncomeType(e.target.value)} required className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm">
                <option value="">Select income type</option>
                {INCOME_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Filing Status</label>
              <select value={filingStatus} onChange={(e) => setFilingStatus(e.target.value)} required className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm">
                <option value="">Select filing status</option>
                {FILING_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Country</label>
              <select value={country} onChange={(e) => setCountry(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm">
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Recent Life Changes</label>
              <textarea value={lifeChanges} onChange={(e) => setLifeChanges(e.target.value)} placeholder="e.g. Bought a home, had a child, started a business, got married..." rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Known Deductions</label>
              <textarea value={deductions} onChange={(e) => setDeductions(e.target.value)} placeholder="e.g. Mortgage interest, charitable donations, student loan interest..." rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm resize-none" />
            </div>
            <button type="submit" disabled={loading || !incomeType || !filingStatus} className="w-full bg-green-600 hover:bg-green-500 disabled:bg-green-800 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-6 rounded-xl transition-all duration-200 text-sm flex items-center justify-center gap-2">
              {loading ? <><span className="animate-spin">⚙️</span>Analyzing Taxes...</> : "🔍 Analyze My Tax Situation"}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2">
          {loading && (
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-12 flex flex-col items-center justify-center text-gray-400">
              <div className="text-5xl mb-4 animate-pulse">🏛️</div>
              <p className="text-lg font-medium">Analyzing your tax situation...</p>
            </div>
          )}
          {error && (
            <div className="bg-red-900/20 border border-red-800 rounded-2xl p-6 text-red-300 text-sm"><strong>Error:</strong> {error}</div>
          )}
          {result && !loading && (
            <div className="bg-gray-900/60 border border-green-500/30 rounded-2xl p-6 lg:p-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-green-300">📋 Tax Planning Report</h2>
                <span className="text-xs text-gray-500">{filingStatus} · {country}</span>
              </div>
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 leading-relaxed whitespace-pre-wrap">{result}</div>
            </div>
          )}
          {!result && !loading && !error && (
            <div className="bg-gray-900/40 border border-dashed border-gray-700 rounded-2xl p-12 flex flex-col items-center justify-center text-gray-500">
              <div className="text-5xl mb-4">📋</div>
              <p className="text-lg">Enter your tax details</p>
              <p className="text-sm mt-1">Your personalized tax plan will appear here</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
