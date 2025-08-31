import React, { useState, useEffect } from 'react';
import { InformationCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { getContractInfo } from '../services/api';
import { ContractInfo as ContractInfoType } from '../types';

const ContractInfo: React.FC = () => {
  const [contractInfo, setContractInfo] = useState<ContractInfoType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContractInfo = async () => {
      try {
        setLoading(true);
        const response = await getContractInfo();
        setContractInfo(response);
      } catch (err: any) {
        setError(err.response?.data?.error?.message || 'Failed to fetch contract information');
      } finally {
        setLoading(false);
      }
    };

    fetchContractInfo();
  }, []);

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const getNetworkColor = (network: string) => {
    switch (network.toLowerCase()) {
      case 'mainnet':
        return 'bg-blue-100 text-blue-800';
      case 'sepolia':
        return 'bg-purple-100 text-purple-800';
      case 'hardhat':
        return 'bg-yellow-100 text-yellow-800';
      case 'mock':
        return 'bg-gray-100 text-gray-800';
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
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Smart Contract Information
        </h1>
        <p className="text-gray-600">
          Details about the Green Hydrogen Credits smart contract
        </p>
      </div>

      {contractInfo && (
        <div className="space-y-6">
          {/* Contract Overview */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center mb-4">
              <InformationCircleIcon className="h-8 w-8 text-green-hydrogen-500 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Contract Overview</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Contract Address</h3>
                <p className="text-sm text-gray-600 font-mono">
                  {contractInfo.data.contractAddress}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Formatted: {formatAddress(contractInfo.data.contractAddress)}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Total Supply</h3>
                <p className="text-2xl font-bold text-green-hydrogen-600">
                  {parseInt(contractInfo.data.totalSupply).toLocaleString()}
                </p>
                <p className="text-sm text-gray-500">Total credits minted</p>
              </div>
            </div>
          </div>

          {/* Network Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Network Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Network</h3>
                <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getNetworkColor(contractInfo.data.network)}`}>
                  {contractInfo.data.network}
                </span>
                {contractInfo.data.mode && (
                  <p className="text-sm text-gray-500 mt-1">
                    Mode: {contractInfo.data.mode}
                  </p>
                )}
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Chain ID</h3>
                <p className="text-2xl font-bold text-blue-600">
                  {contractInfo.data.chainId}
                </p>
                <p className="text-sm text-gray-500">Network identifier</p>
              </div>
            </div>
          </div>

          {/* Contract Features */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Contract Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">Core Functions</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-hydrogen-500 rounded-full mr-2"></div>
                    Mint new credits (issuer only)
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-hydrogen-500 rounded-full mr-2"></div>
                    Transfer credits between addresses
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-hydrogen-500 rounded-full mr-2"></div>
                    Query credit volumes and balances
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-hydrogen-500 rounded-full mr-2"></div>
                    Role-based access control
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">Technical Details</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    ERC-721 compliant NFT
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    OpenZeppelin contracts
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    Solidity 0.8.20
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    Event emission for transparency
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Status Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Status Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <InformationCircleIcon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">Contract Status</h3>
                <p className="text-sm text-gray-500">
                  {contractInfo.data.mode === 'mock' ? 'Mock Mode (Testing)' : 'Live Network'}
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <InformationCircleIcon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">Network Status</h3>
                <p className="text-sm text-gray-500">
                  {contractInfo.data.network} (Chain ID: {contractInfo.data.chainId})
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <InformationCircleIcon className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">API Status</h3>
                <p className="text-sm text-gray-500">
                  Connected and operational
                </p>
              </div>
            </div>
          </div>

          {/* Information Card */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-medium text-blue-900 mb-2">
              About This Contract
            </h3>
            <div className="text-sm text-blue-800 space-y-2">
              <p>
                • The Green Hydrogen Credits contract is an ERC-721 NFT contract that represents green hydrogen credits
              </p>
              <p>
                • Each token represents a specific volume of green hydrogen (in kilograms)
              </p>
              <p>
                • Only addresses with the ISSUER_ROLE can mint new credits
              </p>
              <p>
                • Credits can be transferred between addresses like any other NFT
              </p>
              <p>
                • All minting and transfer events are recorded on the blockchain
              </p>
              <p>
                • The contract uses OpenZeppelin's secure and audited contract libraries
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContractInfo;
