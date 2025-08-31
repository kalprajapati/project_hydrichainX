import React, { useState } from 'react';
import { PlusCircleIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { issueCredit } from '../services/api';
import { IssueCreditResponse } from '../types';

const IssueCredits: React.FC = () => {
  const [formData, setFormData] = useState({
    to: '',
    volume: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IssueCreditResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.to.trim()) {
      setError('Recipient address is required');
      return false;
    }
    
    if (!/^0x[a-fA-F0-9]{40}$/.test(formData.to)) {
      setError('Invalid Ethereum address format');
      return false;
    }
    
    if (!formData.volume.trim()) {
      setError('Volume is required');
      return false;
    }
    
    const volume = parseFloat(formData.volume);
    if (isNaN(volume) || volume <= 0) {
      setError('Volume must be a positive number');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await issueCredit({
        to: formData.to,
        volume: parseFloat(formData.volume)
      });
      
      setResult(response);
      
      // Reset form on success
      setFormData({
        to: '',
        volume: ''
      });
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to issue credits');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      to: '',
      volume: ''
    });
    setResult(null);
    setError(null);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Issue Green Hydrogen Credits
        </h1>
        <p className="text-gray-600">
          Mint new green hydrogen credits and assign them to a recipient address
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Recipient Address */}
          <div>
            <label htmlFor="to" className="block text-sm font-medium text-gray-700 mb-2">
              Recipient Address
            </label>
            <input
              type="text"
              id="to"
              name="to"
              value={formData.to}
              onChange={handleInputChange}
              placeholder="0x1234567890123456789012345678901234567890"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-hydrogen-500 focus:border-green-hydrogen-500"
              disabled={loading}
            />
            <p className="mt-1 text-sm text-gray-500">
              The Ethereum address that will receive the credits
            </p>
          </div>

          {/* Volume */}
          <div>
            <label htmlFor="volume" className="block text-sm font-medium text-gray-700 mb-2">
              Volume (kg)
            </label>
            <input
              type="number"
              id="volume"
              name="volume"
              value={formData.volume}
              onChange={handleInputChange}
              placeholder="1000"
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-hydrogen-500 focus:border-green-hydrogen-500"
              disabled={loading}
            />
            <p className="mt-1 text-sm text-gray-500">
              The amount of green hydrogen credits to issue (in kilograms)
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="flex items-center">
                <ExclamationTriangleIcon className="h-5 w-5 text-red-400 mr-2" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          )}

          {/* Success Message */}
          {result && (
            <div className="bg-green-50 border border-green-200 rounded-md p-4">
              <div className="flex items-center">
                <CheckCircleIcon className="h-5 w-5 text-green-400 mr-2" />
                <div>
                  <h3 className="text-sm font-medium text-green-800">
                    Credits issued successfully!
                  </h3>
                  <div className="mt-2 text-sm text-green-700">
                    <p><strong>Token ID:</strong> {result.data.tokenId}</p>
                    <p><strong>Recipient:</strong> {result.data.recipient}</p>
                    <p><strong>Volume:</strong> {result.data.volume} kg</p>
                    <p><strong>Transaction Hash:</strong> {result.data.transactionHash}</p>
                    <p><strong>Block Number:</strong> {result.data.blockNumber}</p>
                    <p><strong>Gas Used:</strong> {result.data.gasUsed}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-green-hydrogen-600 hover:bg-green-hydrogen-700 disabled:bg-green-hydrogen-400 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Issuing Credits...
                </>
              ) : (
                <>
                  <PlusCircleIcon className="h-5 w-5 mr-2" />
                  Issue Credits
                </>
              )}
            </button>
            
            <button
              type="button"
              onClick={resetForm}
              disabled={loading}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors duration-200"
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Information Card */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-blue-900 mb-2">
          About Green Hydrogen Credits
        </h3>
        <div className="text-sm text-blue-800 space-y-2">
          <p>
            • Each credit represents a specific volume of green hydrogen (in kilograms)
          </p>
          <p>
            • Credits are minted as non-fungible tokens (NFTs) on the blockchain
          </p>
          <p>
            • Only authorized issuers can mint new credits
          </p>
          <p>
            • Credits can be transferred between addresses like any other NFT
          </p>
          <p>
            • All transactions are recorded on the blockchain for transparency
          </p>
        </div>
      </div>
    </div>
  );
};

export default IssueCredits;
