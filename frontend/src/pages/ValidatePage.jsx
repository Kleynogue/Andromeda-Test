import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:3000';

const ValidatePage = () => {
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState('Validating your referral...');
  const [error, setError] = useState(false);

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      setMessage('No validation token found.');
      setError(true);
      return;
    }

    const validateReferral = async () => {
      try {
        await axios.get(`${API_URL}/referrals/validate?token=${token}`);
        setMessage('Thank you for validating! You can now sign up to complete the referral.');
        setError(false);
      } catch (err) {
        setMessage(err.response?.data?.message || 'Validation failed. The link may be invalid or expired.');
        setError(true);
      }
    };

    validateReferral();
  }, [searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center text-center bg-gray-100 p-4">
      <div className={`bg-white p-10 rounded-lg shadow-md ${error ? 'border-t-4 border-red-500' : 'border-t-4 border-green-500'}`}>
        <h1 className="text-3xl font-bold mb-4">Referral Validation</h1>
        <p className="text-lg mb-6">{message}</p>
        {!error && (
          <Link to="/auth" className="bg-blue-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-600">
            Click here to Sign Up!
          </Link>
        )}
      </div>
    </div>
  );
};

export default ValidatePage;
