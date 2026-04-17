import React, { useState, useEffect } from 'react';
import API from '../api';
import { PlusCircle, Search, ClipboardCheck, Box, Package } from 'lucide-react';

const StaffDashboard = () => {
  const [foundItems, setFoundItems] = useState([]);
  const [claims, setClaims] = useState([]);
  const [view, setView] = useState('list'); // 'list' | 'log' | 'claims'
  const [formData, setFormData] = useState({ itemName: '', description: '', locationFound: '', dateFound: '' });

  useEffect(() => {
    if (view === 'list') {
      API.get('/items/found-items').then(res => setFoundItems(res.data)).catch(console.error);
    } else if (view === 'claims') {
      API.get('/claims').then(res => setClaims(res.data)).catch(console.error);
    }
  }, [view]);

  const handleLogSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/items/found', formData);
      setView('list');
      setFormData({ itemName: '', description: '', locationFound: '', dateFound: '' });
    } catch (err) {
      alert('Failed to log found item');
    }
  };

  const handleVerifyClaim = async (id, status) => {
    try {
      await API.put(`/claims/${id}/verify`, { status });
      // Refresh claims list
      const res = await API.get('/claims');
      setClaims(res.data);
    } catch (err) {
      alert('Failed to verify claim');
    }
  };

  return (
    <div className="py-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Staff Control Center</h1>
          <p className="text-gray-500 font-medium">Manage recovered items and verify ownership claims</p>
        </div>
        <div className="flex bg-white rounded-2xl p-1 shadow-sm border border-gray-100">
          <button 
            onClick={() => setView('list')}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${
              view === 'list' ? 'bg-indigo-700 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            Inventory
          </button>
          <button 
            onClick={() => setView('claims')}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${
              view === 'claims' ? 'bg-indigo-700 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            Claims
          </button>
          <button 
            onClick={() => setView('log')}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${
              view === 'log' ? 'bg-indigo-700 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            Log Item
          </button>
        </div>
      </div>

      {view === 'log' && (
        <div className="max-w-2xl bg-white p-8 rounded-3xl shadow-xl border border-gray-50 mx-auto">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-indigo-50 text-indigo-700 rounded-2xl">
              <PlusCircle size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Log a Found Item</h2>
          </div>
          <form onSubmit={handleLogSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Item Name</label>
              <input type="text" required placeholder="E.g., Leather Wallet" className="w-full bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-500 rounded-2xl outline-none px-4 py-3 transition-all" value={formData.itemName} onChange={e => setFormData({...formData, itemName: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Description</label>
              <textarea required placeholder="Briefly describe the item..." className="w-full bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-500 rounded-2xl outline-none px-4 py-3 h-32 transition-all" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Location Found</label>
                <input type="text" required placeholder="Gate B12" className="w-full bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-500 rounded-2xl outline-none px-4 py-3 transition-all" value={formData.locationFound} onChange={e => setFormData({...formData, locationFound: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Date Found</label>
                <input type="date" required className="w-full bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-500 rounded-2xl outline-none px-4 py-3 transition-all" value={formData.dateFound} onChange={e => setFormData({...formData, dateFound: e.target.value})} />
              </div>
            </div>
            <div className="flex space-x-4 pt-6 mt-4">
              <button type="submit" className="flex-1 bg-indigo-700 hover:bg-indigo-800 text-white py-3.5 rounded-2xl font-bold shadow-lg transition-all active:scale-[0.98]">Submit Log</button>
              <button type="button" onClick={() => setView('list')} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3.5 rounded-2xl font-bold transition-all">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {view === 'list' && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {foundItems.map(item => (
             <div key={item._id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
               <div className={`absolute left-0 top-0 w-1.5 h-full ${
                 item.status === 'Found' ? 'bg-amber-400' :
                 item.status === 'Matched' ? 'bg-indigo-400' : 'bg-green-400'
               }`}></div>
               <div className="flex justify-between items-start mb-3 pl-3">
                 <h3 className="text-xl font-bold text-gray-800">{item.itemName}</h3>
                 <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    item.status === 'Found' ? 'bg-amber-50 text-amber-700' :
                    item.status === 'Matched' ? 'bg-indigo-50 text-indigo-700' : 'bg-green-50 text-green-700'
                 }`}>{item.status}</span>
               </div>
               <p className="text-sm text-gray-500 mb-5 pl-3 line-clamp-2">{item.description}</p>
               <div className="text-xs text-indigo-600 font-bold pl-3 flex items-center space-x-2">
                 <Search size={14} />
                 <span>Found at {item.locationFound}</span>
               </div>
             </div>
          ))}
          {foundItems.length === 0 && (
            <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-gray-200">
               <Package className="mx-auto text-gray-300 mb-4" size={48} />
               <p className="text-gray-400 font-bold text-lg">No recovered items in inventory yet.</p>
            </div>
          )}
        </div>
      )}

      {view === 'claims' && (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-indigo-50/50 text-indigo-900 text-[11px] font-black border-b uppercase tracking-widest">
                <th className="px-8 py-5">Item Details</th>
                <th className="px-8 py-5">Passenger Info</th>
                <th className="px-8 py-5 text-center">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {claims.map(claim => (
                <tr key={claim._id} className="hover:bg-indigo-50/30 transition-colors">
                  <td className="px-8 py-5">
                    <div className="font-bold text-gray-800">{claim.itemReport?.itemName || 'N/A'}</div>
                    <div className="text-xs text-gray-400 mt-0.5">Ref: {claim.foundItem?.itemName || 'N/A'}</div>
                  </td>
                  <td className="px-8 py-5 text-gray-600">
                    <div className="font-bold">{claim.passenger?.name || 'N/A'}</div>
                    <div className="text-xs text-indigo-500">{claim.passenger?.email || ''}</div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                      claim.status === 'Pending Verification' ? 'bg-amber-100 text-amber-700' :
                      claim.status === 'Verified' ? 'bg-indigo-100 text-indigo-700' :
                      claim.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {claim.status}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex justify-end space-x-2">
                       {claim.status === 'Pending Verification' && (
                         <>
                           <button onClick={() => handleVerifyClaim(claim._id, 'Verified')} className="px-4 py-2 bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md hover:bg-indigo-800 transition-all">Verify</button>
                           <button onClick={() => handleVerifyClaim(claim._id, 'Rejected')} className="px-4 py-2 bg-white border border-red-200 text-red-600 rounded-xl text-xs font-bold hover:bg-red-50 transition-all">Reject</button>
                         </>
                       )}
                       {claim.status === 'Verified' && (
                         <button onClick={() => handleVerifyClaim(claim._id, 'Released')} className="px-5 py-2 bg-green-600 text-white rounded-xl text-xs font-bold shadow-md hover:bg-green-700 transition-all">Release Item</button>
                       )}
                    </div>
                  </td>
                </tr>
              ))}
              {claims.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-8 py-20 text-center text-gray-400 font-bold italic">No claims awaiting management.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StaffDashboard;
