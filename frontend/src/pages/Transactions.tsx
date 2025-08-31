import React, { useState, useEffect } from 'react';
import { ClockIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { getTransactionEvents } from '../services/api';
import { TransactionResponse } from '../types';

const Transactions: React.FC = () => {
  const [transactions, setTransactions] = useState<TransactionResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    fromBlock: '',
    toBlock: '',
    limit: '50'
  });

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const response = await getTransactionEvents(
        filters.fromBlock ? parseInt(filters.fromBlock) : undefined,
        filters.toBlock || undefined,
        parseInt(filters.limit)
      );
      setTransactions(response);
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchTransactions();
  };

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'CreditIssued':
        return 'bg-green-100 text-green-800';
      case 'CreditTransferred':
        return 'bg-blue-100 text-blue-800';
      case 'CreditBurned':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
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
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Transaction History
        </h1>
        <p className="text-gray-600">
          Monitor all blockchain activity for green hydrogen credits
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Filters</h2>
        <form onSubmit={handleFilterSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label htmlFor="fromBlock" className="block text-sm font-medium text-gray-700 mb-1">
              From Block
            </label>
            <input
              type="number"
              id="fromBlock"
              name="fromBlock"
              value={filters.fromBlock}
              onChange={handleFilterChange}
              placeholder="0"
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-hydrogen-500 focus:border-green-hydrogen-500"
            />
          </div>
          <div>
            <label htmlFor="toBlock" className="block text-sm font-medium text-gray-700 mb-1">
              To Block
            </label>
            <input
              type="text"
              id="toBlock"
              name="toBlock"
              value={filters.toBlock}
              onChange={handleFilterChange}
              placeholder="latest"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-hydrogen-500 focus:border-green-hydrogen-500"
            />
          </div>
          <div>
            <label htmlFor="limit" className="block text-sm font-medium text-gray-700 mb-1">
              Limit
            </label>
            <input
              type="number"
              id="limit"
              name="limit"
              value={filters.limit}
              onChange={handleFilterChange}
              placeholder="50"
              min="1"
              max="1000"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-hydrogen-500 focus:border-green-hydrogen-500"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-green-hydrogen-600 hover:bg-green-hydrogen-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
            >
              Apply Filters
            </button>
          </div>
        </form>
      </div>

      {/* Summary Stats */}
      {transactions && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-hydrogen-600">
                {transactions.data.totalEvents}
              </p>
              <p className="text-sm text-gray-500">Total Events</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {transactions.data.returnedEvents}
              </p>
              <p className="text-sm text-gray-500">Returned Events</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {transactions.data.fromBlock}
              </p>
              <p className="text-sm text-gray-500">From Block</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-600">
                {transactions.data.toBlock}
              </p>
              <p className="text-sm text-gray-500">To Block</p>
            </div>
          </div>
        </div>
      )}

      {/* Transactions Table */}
      {transactions && transactions.data.events.length > 0 ? (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Transaction Events</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Token ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Volume
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    From/To
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Block
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Timestamp
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Transaction Hash
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {transactions.data.events.map((event, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getEventTypeColor(event.type)}`}>
                        {event.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {event.tokenId ? `#${event.tokenId}` : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {event.volume ? `${parseFloat(event.volume).toLocaleString()} kg` : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {event.type === 'CreditIssued' ? (
                        <span>To: {event.to && formatAddress(event.to)}</span>
                      ) : event.type === 'CreditTransferred' ? (
                        <div>
                          <div>From: {event.from && formatAddress(event.from)}</div>
                          <div>To: {event.to && formatAddress(event.to)}</div>
                        </div>
                      ) : event.type === 'CreditBurned' ? (
                        <span>From: {event.from && formatAddress(event.from)}</span>
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {event.blockNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {event.timestamp ? formatTimestamp(event.timestamp) : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatAddress(event.transactionHash)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <ClockIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Transactions Found</h3>
          <p className="text-gray-500">
            No transaction events found for the specified criteria.
          </p>
        </div>
      )}
    </div>
  );
};

export default Transactions;
