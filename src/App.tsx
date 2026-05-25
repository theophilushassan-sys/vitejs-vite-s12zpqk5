import React, { useState, useMemo } from 'react';

// --- Types & Mock Data ---
type Region = 'All FCT' | 'AMAC' | 'Bwari' | 'Gwagwalada' | 'Kuje';
type Gender = 'All' | 'Male' | 'Female';
type Severity = 'All' | 'Stage 1' | 'Stage 2' | 'Crisis';

interface DistrictData {
  name: string;
  cases: number;
  weight: string;
  status: 'High' | 'Moderate' | 'Stable';
}

const REGIONAL_METRICS: Record<Region, { 
  patients: number, 
  spike: number, 
  driver: string, 
  compliance: number,
  trend: number[],
  districts: DistrictData[]
}> = {
  'All FCT': { 
    patients: 42150, spike: 34.2, driver: 'Sedentary Lifestyle', compliance: 62, 
    trend: [45, 68, 100], 
    districts: [
      { name: 'Garki/Wuse', cases: 12400, weight: '29.4%', status: 'High' },
      { name: 'Kubwa', cases: 8200, weight: '19.4%', status: 'High' },
      { name: 'Lugbe', cases: 9100, weight: '21.5%', status: 'Moderate' }
    ]
  },
  'AMAC': { 
    patients: 18400, spike: 41.5, driver: 'Workplace Stress', compliance: 58, 
    trend: [30, 55, 100],
    districts: [{ name: 'Central Area', cases: 8400, weight: '45.6%', status: 'High' }, { name: 'Asokoro', cases: 10000, weight: '54.4%', status: 'High' }]
  },
  'Bwari': { 
    patients: 12100, spike: 28.1, driver: 'Dietary Shifts', compliance: 65, 
    trend: [50, 75, 100],
    districts: [{ name: 'Dutse-Alhaji', cases: 6100, weight: '50.4%', status: 'Moderate' }, { name: 'Ushafa', cases: 6000, weight: '49.6%', status: 'Stable' }]
  },
  'Gwagwalada': { 
    patients: 6500, spike: 18.4, driver: 'Late Diagnosis', compliance: 71, 
    trend: [60, 80, 100],
    districts: [{ name: 'Dwagwalada Town', cases: 4500, weight: '69.2%', status: 'Moderate' }]
  },
  'Kuje': { 
    patients: 5150, spike: 15.2, driver: 'Limited Screening', compliance: 68, 
    trend: [70, 85, 100],
    districts: [{ name: 'Kuje Central', cases: 5150, weight: '100%', status: 'Stable' }]
  }
};

export default function HypertensionDashboard() {
  const [region, setRegion] = useState<Region>('All FCT');
  const [gender, setGender] = useState<Gender>('All');
  const [severity, setSeverity] = useState<Severity>('All');

  const data = useMemo(() => REGIONAL_METRICS[region], [region]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans">
      {/* Header & Slicers */}
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-blue-400">Hypertension Executive Tracker (25-40 Yrs)</h1>
          <p className="text-slate-400 text-sm">FCT Abuja Analytical Report • 2023 - 2026 Q2</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <select 
            className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm outline-none focus:border-blue-500"
            value={region} onChange={(e) => setRegion(e.target.value as Region)}
          >
            {Object.keys(REGIONAL_METRICS).map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          
          <select 
            className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm outline-none focus:border-blue-500"
            value={gender} onChange={(e) => setGender(e.target.value as Gender)}
          >
            <option value="All">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <select 
            className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm outline-none focus:border-blue-500"
            value={severity} onChange={(e) => setSeverity(e.target.value as Severity)}
          >
            <option value="All">All Severities</option>
            <option value="Stage 1">Stage 1</option>
            <option value="Stage 2">Stage 2</option>
            <option value="Crisis">Crisis</option>
          </select>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard title="Active Patient Log" value={data.patients.toLocaleString()} sub="Registered 2026" color="border-blue-500" />
        <KPICard title="3-Year Net Spike" value={`${data.spike}%`} sub="Increase since 2023" color="border-rose-500" />
        <KPICard title="Primary Driver" value={data.driver} sub="Dominant lifestyle risk" color="border-amber-500" />
        <KPICard title="Compliance Rate" value={`${data.compliance}%`} sub="Treatment Adherence" color="border-emerald-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Historical Trend Chart */}
        <div className="lg:col-span-2 bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-sm font-semibold text-slate-400 mb-6 uppercase tracking-wider">Historical Case Growth (2023 - 2026)</h3>
          <div className="flex items-end justify-between h-48 px-4 gap-4">
            {['2023', '2024', '2026'].map((year, i) => (
              <div key={year} className="flex-1 flex flex-col items-center gap-2 group">
                <div 
                  style={{ height: `${data.trend[i]}%` }}
                  className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t transition-all duration-500 group-hover:from-blue-500 group-hover:to-white"
                />
                <span className="text-xs text-slate-500">{year}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insight Panel */}
        <div className="bg-blue-600/10 border border-blue-500/30 p-6 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 bg-blue-500 text-[10px] font-bold text-white rounded-bl-lg">AI INSIGHT</div>
            <h3 className="text-blue-400 font-bold mb-4">Executive Gist: {region}</h3>
            <p className="text-slate-300 text-sm leading-relaxed italic">
              "The {region} sector exhibits a {data.spike > 30 ? 'critical' : 'moderate'} upward trajectory. 
              The primary concern remains {data.driver.toLowerCase()}, specifically impacting young professionals. 
              {data.compliance < 65 ? ' Urgent intervention in treatment compliance is required.' : ' Compliance is stabilizing, but screening must scale.'}"
            </p>
            <div className="mt-6 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
                <span className="text-[10px] text-blue-400 font-mono uppercase tracking-tighter">Analyzing real-time datasets...</span>
            </div>
        </div>
      </div>

      {/* Grid Report Table */}
      <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Neighborhood Hotspot Matrix</h3>
            <span className="text-[10px] px-2 py-1 bg-slate-800 rounded text-slate-400">Drill-down active</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950 text-slate-500">
              <tr>
                <th className="p-4 font-medium">Sub-District</th>
                <th className="p-4 font-medium">Vol. Count</th>
                <th className="p-4 font-medium">Sample Weight</th>
                <th className="p-4 font-medium">Clinical Flag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {data.districts.map((dist, idx) => (
                <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 font-semibold">{dist.name}</td>
                  <td className="p-4 font-mono">{dist.cases.toLocaleString()}</td>
                  <td className="p-4">
                    <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: dist.weight }} />
                    </div>
                    <span className="text-[10px] text-slate-500">{dist.weight}</span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                      dist.status === 'High' ? 'bg-rose-500/20 text-rose-500' : 
                      dist.status === 'Moderate' ? 'bg-amber-500/20 text-amber-500' : 'bg-emerald-500/20 text-emerald-500'
                    }`}>
                      ● {dist.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function KPICard({ title, value, sub, color }: { title: string, value: string, sub: string, color: string }) {
  return (
    <div className={`bg-slate-900 p-5 rounded-xl border-l-4 ${color} shadow-lg`}>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{title}</p>
      <h2 className="text-2xl font-bold text-slate-100 mb-1">{value}</h2>
      <p className="text-[10px] text-slate-400">{sub}</p>
    </div>
  );
}