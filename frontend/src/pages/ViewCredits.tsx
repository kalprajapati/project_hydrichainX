import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { CreditCardIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { getCreditsForAddress } from '../services/api';
import { CreditResponse } from '../types';

const ViewCredits: React.FC = () => {
  const { address } = useParams<{ address: string }>();
  const [credits, setCredits] = useState<CreditResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCredits = async () => {
      if (!address) return;
      
      try {
        setLoading(true);
        const response = await getCreditsForAddress(address);
        setCredits(response);
      } catch (err: any) {
        setError(err.response?.data?.error?.message || 'Failed to fetch credits');
      } finally {
        setLoading(false);
      }
    };

    fetchCredits();
  }, [address]);

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-hydrogen-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="h-6 w-6 text-red-400 mr-2" />
            <h3 className="text-lg font-medium text-red-800">Error</h3>
          </div>
          <p className="mt-2 text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Green Hydrogen Credits
        </h1>
        <p className="text-gray-600">
          Credits owned by {address && formatAddress(address)}
        </p>
      </div>

      {credits && (
        <div className="space-y-6">
          {/* Summary Card */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <CreditCardIcon className="h-8 w-8 text-green-hydrogen-500 mr-3" />
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Credit Summary</h2>
                  <p className="text-gray-600">Address: {address}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-hydrogen-600">
                  {credits.data.balance}
                </p>
                <p className="text-sm text-gray-500">Total Credits</p>
              </div>
            </div>
          </div>

          {/* Credits List */}
          {credits.data.credits.length > 0 ? (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Credit Details</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Token ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Volume (kg)
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Owner
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {credits.data.credits.map((credit, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          #{credit.tokenId}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {parseFloat(credit.volume).toLocaleString()} kg
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {formatAddress(credit.owner)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <CreditCardIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Credits Found</h3>
              <p className="text-gray-500">
                This address doesn't own any green hydrogen credits yet.
              </p>
            </div>
          )}

          {/* Statistics */}
          {credits.data.credits.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-hydrogen-600">
                    {credits.data.credits.length}
                  </p>
                  <p className="text-sm text-gray-500">Total Credit Tokens</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">
                    {credits.data.credits.reduce((total, credit) => total + parseFloat(credit.volume), 0).toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500">Total Volume (kg)</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-600">
                    {credits.data.credits.length > 0 ? 
                      (credits.data.credits.reduce((total, credit) => total + parseFloat(credit.volume), 0) / credits.data.credits.length).toFixed(2) : 
                      '0'
                    }
                  </p>
                  <p className="text-sm text-gray-500">Average Volume (kg)</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ViewCredits;
