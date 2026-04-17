import React, { useState, useEffect } from 'react';
import API from '../api';
import { Activity, Package, Search, CheckCircle, AlertTriangle } from 'lucide-react';

const AdminDashboard = () => {
  const [logs, setLogs] = useState([]);
  const [view, setView] = useState('stats'); // 'stats' | 'logs'
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalLost: 124,  // Mock initial data
    totalFound: 82,
    totalClaims: 45
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await API.get('/audit');
        if (Array.isArray(res.data)) {
          setLogs(res.data);
        }
      } catch (error) {
        console.error("Audit Logs Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading && logs.length === 0 && view === 'logs') {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="py-8 space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Executive Dashboard</h1>
          <p className="text-gray-500 font-medium tracking-tight">System overview, audit logs, and performance metrics</p>
        </div>
        <div className="flex bg-white rounded-2xl p-1 shadow-sm border border-gray-100">
          <button 
            onClick={() => setView('stats')}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${
              view === 'stats' ? 'bg-indigo-700 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            Insights
          </button>
          <button 
            onClick={() => setView('logs')}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${
              view === 'logs' ? 'bg-indigo-700 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            Audit Logs
          </button>
        </div>
      </div>

      {view === 'stats' ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-red-50 text-red-600 rounded-2xl group-hover:scale-110 transition-transform">
                  <Package size={24} />
                </div>
                <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded-lg">High Priority</span>
              </div>
              <p className="text-gray-500 text-sm font-medium">Total Lost Reports</p>
              <h3 className="text-3xl font-black text-gray-900 mt-1">{stats.totalLost}</h3>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-indigo-50 text-indigo-700 rounded-2xl group-hover:scale-110 transition-transform">
                  <Search size={24} />
                </div>
                <span className="text-xs font-bold text-indigo-500 bg-indigo-50 px-2 py-1 rounded-lg">Matches</span>
              </div>
              <p className="text-gray-500 text-sm font-medium">Items Recovered</p>
              <h3 className="text-3xl font-black text-gray-900 mt-1">{stats.totalFound}</h3>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-2xl group-hover:scale-110 transition-transform">
                  <CheckCircle size={24} />
                </div>
                <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-lg">+12% vs LY</span>
              </div>
              <p className="text-gray-500 text-sm font-medium">Successful Claims</p>
              <h3 className="text-3xl font-black text-gray-900 mt-1">{stats.totalClaims}</h3>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl group-hover:scale-110 transition-transform">
                  <AlertTriangle size={24} />
                </div>
                <span className="text-xs font-bold text-amber-500 bg-amber-50 px-2 py-1 rounded-lg">Needs Review</span>
              </div>
              <p className="text-gray-500 text-sm font-medium">Pending Matches</p>
              <h3 className="text-3xl font-black text-gray-900 mt-1">24</h3>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                 <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
                 <span>Activity Trends</span>
               </h3>
               <div className="h-64 bg-gray-50 rounded-2xl flex items-end p-6 justify-between space-x-2">
                  {[40, 70, 45, 90, 65, 80, 50, 85, 60, 95].map((h, i) => (
                    <div key={i} className="flex-1 bg-indigo-200 hover:bg-indigo-600 transition-all rounded-t-lg" style={{ height: `${h}%` }}></div>
                  ))}
               </div>
               <div className="flex justify-between mt-4 text-[10px] text-gray-400 font-bold uppercase tracking-wider px-2">
                  <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span>
               </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                 <div className="w-2 h-8 bg-amber-500 rounded-full"></div>
                 <span>Category Distribution</span>
               </h3>
               <div className="space-y-5">
                  {[
                    { label: 'Electronics', color: 'bg-indigo-600', w: '75%' },
                    { label: 'Documents', color: 'bg-indigo-400', w: '45%' },
                    { label: 'Luggage', color: 'bg-amber-400', w: '30%' },
                    { label: 'Personal items', color: 'bg-gray-300', w: '15%' },
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm font-semibold text-gray-600 mb-1.5 px-1">
                        <span>{item.label}</span><span>{item.w}</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                        <div className={`${item.color} h-full rounded-full`} style={{ width: item.w }}></div>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-indigo-50/50 border-b border-gray-100">
                <tr>
                  <th className="px-8 py-5 text-left text-[11px] font-black text-indigo-900 uppercase tracking-widest">Time</th>
                  <th className="px-8 py-5 text-left text-[11px] font-black text-indigo-900 uppercase tracking-widest">User</th>
                  <th className="px-8 py-5 text-left text-[11px] font-black text-indigo-900 uppercase tracking-widest">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {Array.isArray(logs) && logs.map(log => (
                  <tr key={log._id} className="hover:bg-indigo-50/30 transition-colors">
                    <td className="px-8 py-5 text-sm font-bold text-gray-500">{new Date(log.createdAt).toLocaleString()}</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center space-x-3">
                        <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs uppercase">
                          {(log.user?.email || 'SYS')[0]}
                        </span>
                        <span className="font-bold text-gray-900">{log.user?.email || 'System Action'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="bg-white border border-gray-100 px-3 py-1.5 rounded-lg text-xs font-bold text-indigo-600 shadow-sm">{log.action}</span>
                    </td>
                    <td className="px-8 py-5 text-gray-500 text-xs font-medium max-w-xs truncate" title={log.details}>{log.details}</td>
                  </tr>
                ))}
                {(!Array.isArray(logs) || logs.length === 0) && (
                  <tr>
                    <td colSpan="4" className="px-8 py-20 text-center text-gray-400 font-bold italic">No audit logs recorded yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
