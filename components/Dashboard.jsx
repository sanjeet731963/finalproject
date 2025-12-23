import { useState, useEffect } from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { getWaterInsights } from '../services/geminiService.js';

const MOCK_TIME_SERIES = [
  { time: '00:00', usage: 12 },
  { time: '04:00', usage: 5 },
  { time: '08:00', usage: 45 },
  { time: '12:00', usage: 30 },
  { time: '16:00', usage: 22 },
  { time: '20:00', usage: 55 },
  { time: '23:59', usage: 15 },
];

const Dashboard = () => {
  const [insights, setInsights] = useState(null);
  const [loadingInsights, setLoadingInsights] = useState(false);

  const fetchAIInsights = async () => {
    try {
      setLoadingInsights(true);
      const res = await getWaterInsights(
        MOCK_TIME_SERIES,
        'Main Household',
        []
      );
      setInsights(res);
    } catch (error) {
      console.error('Failed to fetch AI insights', error);
    } finally {
      setLoadingInsights(false);
    }
  };

  useEffect(() => {
    fetchAIInsights();
  }, []);

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Live Usage Dashboard
          </h1>
          <p className="text-slate-500">
            Real-time monitoring for Main Household
          </p>
        </div>

        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          SYSTEM ONLINE
        </span>
      </header>

      {/* Chart */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold mb-4">Hourly Usage Trend</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_TIME_SERIES}>
              <defs>
                <linearGradient id="usage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopOpacity={0.3} />
                  <stop offset="95%" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="usage"
                strokeWidth={3}
                fill="url(#usage)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Tips */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold mb-4">AI Conservation Tips</h3>

        {loadingInsights ? (
          <p className="text-slate-400">Loading insights...</p>
        ) : (
          <>
            <p className="italic text-blue-700 mb-4">
              "{insights?.summary}"
            </p>

            {insights?.tips?.map((tip, i) => (
              <p key={i} className="text-sm text-slate-600">
                • {tip}
              </p>
            ))}
          </>
        )}

        <button
          onClick={fetchAIInsights}
          className="mt-4 w-full bg-slate-900 text-white py-2 rounded-xl hover:bg-slate-800"
        >
          Refresh Insights
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
