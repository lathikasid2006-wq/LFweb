import React, { useState, useEffect } from 'react';
import API from '../api';
import { PlusCircle, Search, ArrowLeft, CheckCircle, Package, Brain } from 'lucide-react';

const PassengerDashboard = () => {
  const [reports, setReports] = useState([]);
  const [matches, setMatches] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [view, setView] = useState('list'); // 'list' | 'report' | 'matches'
  const [formData, setFormData] = useState({ itemName: '', description: '', placeLost: '', dateLost: '' });

  const fetchReports = async () => {
    try {
      const res = await API.get('/items/my-reports');
      setReports(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMatches = async (reportId) => {
    try {
      const res = await API.get(`/items/matches/${reportId}`);
      setMatches(res.data);
      setView('matches');
    } catch (err) {
      console.error(err);
      alert('Failed to fetch AI matches');
    }
  };

  useEffect(() => {
    if (view === 'list') {
      fetchReports();
    }
  }, [view]);

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/items/report', formData);
      setFormData({ itemName: '', description: '', placeLost: '', dateLost: '' });
      await fetchReports();
      setView('list');
    } catch (err) {
      alert('Failed to submit report');
    }
  };

  return (
    <div className="py-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Your Reports</h1>
          <p className="text-gray-500 font-medium tracking-tight">Track your lost items and view AI matches</p>
        </div>
        {view === 'list' && (
          <button 
            onClick={() => setView('report')}
            className="group relative bg-indigo-700 hover:bg-indigo-800 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-100 transition-all active:scale-95 flex items-center space-x-2"
          >
            <PlusCircle size={20} className="group-hover:rotate-90 transition-transform duration-300" />
            <span>Report Lost Item</span>
          </button>
        )}
        {view !== 'list' && (
          <button 
            onClick={() => setView('list')}
            className="flex items-center space-x-2 text-gray-500 font-bold hover:text-indigo-700 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Dashboard</span>
          </button>
        )}
      </div>

      {view === 'list' && (
        reports.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-20 text-center max-w-2xl mx-auto mt-8">
            <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="text-indigo-600" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No active reports</h3>
            <p className="text-gray-500 mb-8 font-medium">Report an item to begin our AI-powered matching process.</p>
            <button 
              onClick={() => setView('report')}
              className="bg-indigo-700 hover:bg-indigo-800 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-md"
            >
              Start First Report
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reports.map(report => (
              <div key={report._id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all relative overflow-hidden group">
                <div className={`absolute left-0 top-0 w-1.5 h-full ${
                  report.status === 'Lost' ? 'bg-amber-400' : 'bg-indigo-600'
                }`}></div>
                <div className="flex justify-between items-start mb-4 pl-3">
                  <h3 className="text-xl font-bold text-gray-800">{report.itemName}</h3>
                  <span className={`text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-black ${
                    report.status === 'Lost' ? 'bg-amber-50 text-amber-700' : 'bg-indigo-50 text-indigo-700'
                  }`}>
                    {report.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-6 pl-3 line-clamp-2 italic">"{report.description}"</p>
                <div className="flex justify-between text-[11px] text-gray-400 font-bold uppercase tracking-wider pl-3 border-t pt-4">
                  <span>{new Date(report.dateLost).toLocaleDateString()}</span>
                  <span>{report.placeLost}</span>
                </div>
                <button 
                  onClick={() => { setSelectedReport(report); fetchMatches(report._id); }}
                  className="w-full mt-6 bg-indigo-700 hover:bg-indigo-800 text-white font-bold py-3.5 rounded-2xl transition-all flex items-center justify-center space-x-2 shadow-lg shadow-indigo-100"
                >
                  <Brain size={18} />
                  <span>View AI Matches</span>
                </button>
              </div>
            ))}
          </div>
        )
      )}

      {view === 'matches' && (
        <div className="space-y-6">
          <div className="p-6 bg-indigo-900 rounded-3xl text-white shadow-2xl relative overflow-hidden">
             <div className="absolute right-0 top-0 -mr-16 -mt-16 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
             <div className="relative z-10 flex items-center justify-between">
               <div className="flex items-center space-x-4">
                 <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10">
                   <Brain size={32} />
                 </div>
                 <div>
                    <h2 className="text-2xl font-black">AI Match Analysis</h2>
                    <p className="text-indigo-200 font-medium tracking-tight">Searching for <span className="text-white underline decoration-indigo-400 decoration-2 underline-offset-4">{selectedReport?.itemName}</span></p>
                 </div>
               </div>
               <div className="hidden md:block bg-indigo-800/50 border border-indigo-700/50 px-5 py-3 rounded-2xl text-right">
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300">Min. Threshold</div>
                  <div className="text-xl font-bold font-mono">15.0%</div>
               </div>
             </div>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2">
            {matches.map(item => (
              <div key={item._id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800 tracking-tight">{item.itemName}</h3>
                    <div className="text-right">
                      <div className="text-[9px] font-black text-indigo-500 uppercase tracking-widest mb-1.5 px-2 py-0.5 bg-indigo-50 rounded-lg inline-block">Confidence Score</div>
                      <div className="flex items-center space-x-2 justify-end">
                        <div className={`text-2xl font-black ${
                          item.similarityScore > 75 ? 'text-green-600' : 'text-indigo-600'
                        }`}>{item.similarityScore}%</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full mb-6 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${
                        item.similarityScore > 75 ? 'bg-green-500' : 'bg-indigo-600'
                      }`} 
                      style={{ width: `${item.similarityScore}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-500 mb-6 leading-relaxed italic">"{item.description}"</p>
                </div>
                <div className="flex items-center justify-between border-t pt-5">
                   <div className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-2">
                     <Search size={14} />
                     <span>Found at {item.locationFound}</span>
                   </div>
                   <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-md transition-all active:scale-95">
                     Claim Item
                   </button>
                </div>
              </div>
            ))}
            {matches.length === 0 && (
              <div className="col-span-full py-24 text-center bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                <Brain className="mx-auto text-gray-200 mb-4" size={48} />
                <p className="text-gray-400 font-bold text-lg">Our AI couldn't find a high-confidence match yet.</p>
                <p className="text-gray-400 text-sm">We'll notify you as soon as someone logs something similar.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {view === 'report' && (
        <div className="max-w-2xl bg-white p-10 rounded-3xl shadow-xl border border-gray-50 mx-auto">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-indigo-50 text-indigo-700 rounded-2xl">
              <PlusCircle size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Submit Lost Report</h2>
          </div>
          <form onSubmit={handleReportSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Item Name</label>
              <input type="text" required placeholder="E.g., iPhone 13 Pro" className="w-full bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none rounded-2xl px-5 py-3.5 transition-all" value={formData.itemName} onChange={e => setFormData({...formData, itemName: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Full Description</label>
              <textarea required placeholder="Mention color, brand, or any distinguishing marks..." className="w-full bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none rounded-2xl px-5 py-3.5 h-32 transition-all" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Place Lost</label>
                <input type="text" required placeholder="E.g., Gate B12" className="w-full bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-3.5 transition-all" value={formData.placeLost} onChange={e => setFormData({...formData, placeLost: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Date Lost</label>
                <input type="date" required className="w-full bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-3.5 transition-all" value={formData.dateLost} onChange={e => setFormData({...formData, dateLost: e.target.value})} />
              </div>
            </div>
            <div className="flex space-x-4 pt-6 mt-4">
              <button type="submit" className="flex-1 bg-indigo-700 hover:bg-indigo-800 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 transition-all active:scale-95">Submit Report</button>
              <button type="button" onClick={() => setView('list')} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-4 rounded-2xl font-bold transition-all">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default PassengerDashboard;
