import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  PlusCircleIcon, 
  CreditCardIcon, 
  ClockIcon, 
  InformationCircleIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { checkHealth, getContractInfo, getRecentTransactions } from '../services/api';
import { HealthResponse, ContractInfo as ContractInfoType, TransactionResponse } from '../types';

const Dashboard: React.FC = () => {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [contractInfo, setContractInfo] = useState<ContractInfoType | null>(null);
  const [recentTransactions, setRecentTransactions] = useState<TransactionResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [healthData, contractData, transactionsData] = await Promise.all([
          checkHealth(),
          getContractInfo(),
          getRecentTransactions(5)
        ]);
        
        setHealth(healthData);
        setContractInfo(contractData);
        setRecentTransactions(transactionsData);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error('Dashboard error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const quickActions = [
    {
      name: 'Issue Credits',
      description: 'Mint new green hydrogen credits',
      href: '/issue',
      icon: PlusCircleIcon,
      color: 'bg-green-hydrogen-500 hover:bg-green-hydrogen-600'
    },
    {
      name: 'View Credits',
      description: 'Check credit balances and details',
      href: '/credits/0x1234567890123456789012345678901234567890',
      icon: CreditCardIcon,
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      name: 'Transactions',
      description: 'Monitor blockchain activity',
      href: '/transactions',
      icon: ClockIcon,
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      name: 'Contract Info',
      description: 'View smart contract details',
      href: '/contract',
      icon: InformationCircleIcon,
      color: 'bg-gray-500 hover:bg-gray-600'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-hydrogen-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center">
          <ExclamationTriangleIcon className="h-6 w-6 text-red-400 mr-2" />
          <h3 className="text-lg font-medium text-red-800">Error</h3>
        </div>
        <p className="mt-2 text-red-700">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Green Hydrogen Credits Dashboard
        </h1>
        <p className="text-gray-600">
          Manage and monitor your green hydrogen credit system
        </p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Health Status */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              {health?.status === 'OK' ? (
                <CheckCircleIcon className="h-8 w-8 text-green-500" />
              ) : (
                <ExclamationTriangleIcon className="h-8 w-8 text-red-500" />
              )}
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">API Status</h3>
              <p className="text-sm text-gray-500">
                {health?.status === 'OK' ? 'All systems operational' : 'Service unavailable'}
              </p>
            </div>
          </div>
        </div>

        {/* Contract Info */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <InformationCircleIcon className="h-8 w-8 text-blue-500" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Total Credits</h3>
              <p className="text-2xl font-bold text-gray-900">
                {contractInfo?.data.totalSupply || '0'}
              </p>
              <p className="text-sm text-gray-500">
                {contractInfo?.data.mode === 'mock' ? 'Mock Mode' : 'Live Network'}
              </p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ClockIcon className="h-8 w-8 text-purple-500" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Recent Transactions</h3>
              <p className="text-2xl font-bold text-gray-900">
                {recentTransactions?.data.returnedEvents || '0'}
              </p>
              <p className="text-sm text-gray-500">Last 5 transactions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.name}
              to={action.href}
              className="group relative bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex items-center">
                <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${action.color} text-white transition-colors duration-200`}>
                  <action.icon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900 group-hover:text-green-hydrogen-600 transition-colors duration-200">
                    {action.name}
                  </h3>
                  <p className="text-sm text-gray-500">{action.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      {recentTransactions && recentTransactions.data.events.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Transactions</h2>
          <div className="bg-white rounded-lg shadow overflow-hidden">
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
                      Address
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Block
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {recentTransactions.data.events.slice(0, 5).map((event, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {event.type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {event.tokenId || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {event.volume || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {event.to || event.from || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {event.blockNumber}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
