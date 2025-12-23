
import React, { useState } from 'react';
import { MOCK_DEVICES } from '../constants';
import { Plus, Cpu, RefreshCw, Signal, Settings2 } from 'lucide-react';

const Devices = () => {
  const [devices, setDevices] = useState(MOCK_DEVICES);

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">IoT Ecosystem</h1>
          <p className="text-slate-500">Manage smart meters, tank sensors and leak detectors</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95">
          <Plus className="w-5 h-5" />
          Link New Device
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {devices.map((device) => (
          <div key={device.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl ${
                  device.type === 'flow-meter' ? 'bg-blue-50 text-blue-600' :
                  device.type === 'tank-monitor' ? 'bg-emerald-50 text-emerald-600' :
                  'bg-rose-50 text-rose-600'
                }`}>
                  <Cpu className="w-8 h-8" />
                </div>
                <div className="flex flex-col items-end">
                  <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider ${
                    device.status === 'online' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <Signal className="w-3 h-3" />
                    {device.status.toUpperCase()}
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium mt-1">ID: {device.id}</span>
                </div>
              </div>

              <h3 className="font-bold text-lg text-slate-800 mb-1">{device.name}</h3>
              <p className="text-sm text-slate-500 capitalize mb-6">{device.type.replace('-', ' ')}</p>

              <div className="bg-slate-50 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center text-sm mb-1">
                  <span className="text-slate-500 font-medium">Real-time Data</span>
                  <span className="font-bold text-slate-800">
                    {device.currentReading} {device.type === 'tank-monitor' ? '%' : 'L/m'}
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className={`h-full transition-all duration-1000 ${
                    device.type === 'leak-detector' ? 'bg-rose-500' : 'bg-blue-600'
                  }`} style={{ width: `${Math.min(device.currentReading, 100)}%` }}></div>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <RefreshCw className="w-3 h-3 animate-spin-slow" />
                  Updating...
                </span>
                <button className="text-slate-400 hover:text-slate-800 transition-colors">
                  <Settings2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-xs font-semibold text-slate-500">Last seen: 2m ago</span>
              <button className="text-xs font-bold text-blue-600 hover:underline">View Logs</button>
            </div>
          </div>
        ))}

        <div className="border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-8 text-slate-400 hover:border-blue-300 hover:text-blue-400 transition-all cursor-pointer bg-slate-50/50">
           <Plus className="w-12 h-12 mb-3 opacity-50" />
           <p className="font-bold">Add Manual Meter Reading</p>
           <p className="text-sm opacity-60">For non-smart meters</p>
        </div>
      </div>
    </div>
  );
};

export default Devices;
