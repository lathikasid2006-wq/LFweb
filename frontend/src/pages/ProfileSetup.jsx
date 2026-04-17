import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../api';
import { useNavigate } from 'react-router-dom';

const ProfileSetup = () => {
  const [contact, setContact] = useState('');
  const [idProof, setIdProof] = useState('');
  const { updateProfileStatus } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/setup-profile', { contact, idProof });
      updateProfileStatus(false);
      navigate('/passenger');
    } catch (err) {
      alert('Failed to setup profile');
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-16 bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Complete Your Profile</h2>
      <p className="text-gray-500 mb-8">Please provide your contact details and an ID proof to proceed to the Passenger Dashboard.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="group">
          <label className="block text-sm font-semibold text-gray-700 mb-2 transition-colors group-focus-within:text-indigo-600">Contact Number</label>
          <input
            type="text"
            required
            className="w-full px-4 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
            placeholder="Enter your phone number"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
        </div>

        <div className="group">
          <label className="block text-sm font-semibold text-gray-700 mb-2 transition-colors group-focus-within:text-indigo-600">ID Proof (e.g., Passport Number or National ID)</label>
          <input
            type="text"
            required
            className="w-full px-4 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
            placeholder="Enter ID proof details"
            value={idProof}
            onChange={(e) => setIdProof(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-100 transition-all active:scale-[0.98]"
        >
          Complete Setup
        </button>
      </form>
    </div>
  );
};

export default ProfileSetup;
