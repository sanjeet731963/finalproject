
import React from 'react';
import { Target, Calendar, CheckCircle2, Trophy } from 'lucide-react';

const MOCK_GOALS = [
  { id: 'g1', title: 'Daily Limit', target: 150, current: 85, period: 'Daily' },
  { id: 'g2', title: 'Garden Watering', target: 500, current: 480, period: 'Weekly' },
  { id: 'g3', title: 'Total Savings', target: 5000, current: 3200, period: 'Monthly' },
];

const Goals = () => {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Conservation Goals</h1>
          <p className="text-slate-500">Set targets and earn rewards for saving water</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
          <div className="bg-amber-100 text-amber-600 p-2 rounded-lg">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Rank</div>
            <div className="text-sm font-bold text-slate-800">Top 15%</div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {MOCK_GOALS.map((goal) => (
            <div key={goal.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{goal.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      <Calendar className="w-3 h-3" />
                      {goal.period} Progress
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-slate-800">
                    {Math.round((goal.current / goal.target) * 100)}%
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Complete</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Progress: <span className="text-slate-800 font-bold">{goal.current}L</span></span>
                  <span className="text-slate-500 font-medium">Target: <span className="text-slate-800 font-bold">{goal.target}L</span></span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-700 ${(goal.current / goal.target) > 0.9 ? 'bg-amber-500' : 'bg-blue-600'
                      }`}
                    style={{ width: `${(goal.current / goal.target) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}

          <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" />
            Create Custom Goal
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Trophy className="w-24 h-24" />
            </div>
            <h3 className="text-xl font-bold mb-2">Aqua-Hero Badge</h3>
            <p className="text-slate-400 text-sm mb-6">You're only 50L away from your monthly efficiency badge!</p>

            <div className="bg-slate-800 p-4 rounded-2xl mb-6">
              <div className="flex justify-between mb-2 text-xs font-bold text-slate-400 tracking-wider">
                <span>NEXT REWARD</span>
                <span>75%</span>
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full">
                <div className="bg-blue-400 h-full w-[75%] rounded-full shadow-[0_0_10px_rgba(96,165,250,0.5)]"></div>
              </div>
            </div>

            <button className="w-full bg-blue-600 py-3 rounded-xl font-bold text-sm hover:bg-blue-500 transition-colors">
              View Achievements
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              Completed Tasks
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3 opacity-60">
                <div className="mt-1 flex-shrink-0 w-4 h-4 rounded-full border border-slate-300 bg-green-50 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                </div>
                <p className="text-sm line-through decoration-slate-400">Reduce shower time to 5m</p>
              </div>
              <div className="flex gap-3 opacity-60">
                <div className="mt-1 flex-shrink-0 w-4 h-4 rounded-full border border-slate-300 bg-green-50 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                </div>
                <p className="text-sm line-through decoration-slate-400">Register flow meter</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Plus = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

export default Goals;
