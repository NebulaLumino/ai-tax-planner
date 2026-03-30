'use client';

import { useState } from 'react';

const ACCENT = 'text-emerald-400';

export default function TaxPlannerPage() {
  const [filingStatus, setFilingStatus] = useState('single');
  const [income, setIncome] = useState('');
  const [deductions, setDeductions] = useState('');
  const [expenses, setExpenses] = useState('');
  const [retirement, setRetirement] = useState('');
  const [hsa, setHsa] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filingStatus,
          income,
          deductions,
          expenses,
          retirement,
          hsa,
        }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); }
      else { setResult(data.result); }
    } catch {
      setError('Failed to generate tax plan. Please try again.');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className={`text-4xl font-bold ${ACCENT} mb-2`}>AI Tax Planner</h1>
          <p className="text-gray-400">Optimize your deductions and minimize your tax liability</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 bg-gray-800/50 border border-gray-700 rounded-2xl p-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Filing Status</label>
            <select
              value={filingStatus}
              onChange={e => setFilingStatus(e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="single">Single</option>
              <option value="married_joint">Married Filing Jointly</option>
              <option value="married_separate">Married Filing Separately</option>
              <option value="head_of_household">Head of Household</option>
              <option value="qualifying_surviving_spouse">Qualifying Surviving Spouse</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Annual Income ($)</label>
            <input type="number" value={income} onChange={e => setIncome(e.target.value)} placeholder="e.g. 85000"
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Current Deductions ($)</label>
            <input type="number" value={deductions} onChange={e => setDeductions(e.target.value)} placeholder="e.g. 14000"
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Business Expenses ($)</label>
            <input type="number" value={expenses} onChange={e => setExpenses(e.target.value)} placeholder="e.g. 5000"
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Retirement Contributions ($)</label>
            <input type="number" value={retirement} onChange={e => setRetirement(e.target.value)} placeholder="e.g. 6000"
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">HSA Contributions ($)</label>
            <input type="number" value={hsa} onChange={e => setHsa(e.target.value)} placeholder="e.g. 3500"
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-white font-semibold py-3 rounded-xl transition-colors">
            {loading ? 'Generating Tax Plan...' : 'Generate Tax Plan'}
          </button>
        </form>

        {error && <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-300 text-sm mb-6">{error}</div>}

        {result && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-lg font-semibold ${ACCENT}`}>Your Tax Optimization Plan</h2>
            </div>
            <div className="prose prose-invert prose-emerald max-w-none text-gray-200 text-sm leading-relaxed whitespace-pre-wrap">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
