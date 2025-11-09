import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3000';

const DashboardPage = () => {
  const [referrals, setReferrals] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [referredEmail, setReferredEmail] = useState('');
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  const api = axios.create({
    baseURL: API_URL,
    headers: { Authorization: `Bearer ${token}` },
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [referralsRes, couponsRes] = await Promise.all([
        api.get('/profile/referrals'),
        api.get('/profile/coupons'),
      ]);
      setReferrals(referralsRes.data);
      setCoupons(couponsRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateReferral = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/referrals', { referredEmail });
      setReferredEmail('');
      alert('Referral created successfully!');
      fetchData(); // Refresh data
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create referral');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/auth';
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Your Dashboard</h1>
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
            Logout
          </button>
        </div>

        {/* Create Referral */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Create a New Referral</h2>
          <form onSubmit={handleCreateReferral} className="flex gap-4">
            <input
              type="email"
              value={referredEmail}
              onChange={(e) => setReferredEmail(e.target.value)}
              placeholder="Enter friend's email"
              className="flex-grow p-2 border rounded"
              required
            />
            <button type="submit" className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
              Refer a Friend
            </button>
          </form>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>

        {/* My Referrals */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">My Referrals</h2>
          <div className="space-y-3">
            {referrals.length > 0 ? (
              referrals.map((r) => (
                <div key={r.id} className="bg-gray-50 p-4 rounded-md flex justify-between items-center">
                  <p className="font-mono">{r.referredEmail}</p>
                  <span className={`px-3 py-1 text-sm rounded-full ${r.status === 'completed' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}`}>
                    {r.status}
                  </span>
                </div>
              ))
            ) : (
              <p>You haven't made any referrals yet.</p>
            )}
          </div>
        </div>

        {/* My Coupons */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">My Coupons</h2>
          <div className="space-y-3">
            {coupons.length > 0 ? (
              coupons.map((c) => (
                <div key={c.id} className="bg-blue-50 p-4 rounded-md">
                  <p className="font-bold text-lg text-blue-800">{c.code}</p>
                </div>
              ))
            ) : (
              <p>You don't have any coupons yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
