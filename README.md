# Green Hydrogen Credits API Backend

A Node.js Express.js backend for managing blockchain-based green hydrogen credits using Ethereum smart contracts.

## 🌟 Features

- **RESTful API** for green hydrogen credit management
- **Ethereum Integration** using ethers.js
- **Smart Contract Interaction** for minting and managing credits
- **Comprehensive Logging** with Winston
- **CORS Support** for cross-origin requests
- **Error Handling** with detailed error responses
- **Security Middleware** with Helmet
- **Transaction Event Monitoring** for blockchain activities

## 🏗️ Architecture

```
├── index.js                 # Main application entry point
├── middleware/              # Express middleware
│   ├── logger.js           # Winston logging configuration
│   └── errorHandler.js     # Global error handling
├── services/               # Business logic services
│   └── blockchainService.js # Ethereum interaction service
├── controllers/            # Request handlers
│   ├── creditsController.js    # Credit operations
│   └── transactionsController.js # Transaction operations
├── routes/                 # API route definitions
│   ├── credits.js         # Credit-related routes
│   └── transactions.js    # Transaction-related routes
├── utils/                  # Utility functions
│   └── init.js            # Application initialization
└── logs/                  # Application logs (auto-created)
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Ethereum node (Hardhat, Infura, Alchemy, etc.)
- Deployed GreenHydrogenCredits smart contract

### Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   # Ethereum Network Configuration
   RPC_URL=http://127.0.0.1:8545
   NETWORK_ID=31337
   
   # Contract Configuration
   CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
   
   # Wallet Configuration
   PRIVATE_KEY=0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
   ISSUER_ADDRESS=0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
   
   # Server Configuration
   PORT=3000
   NODE_ENV=development
   
   # Logging Configuration
   LOG_LEVEL=info
   ```

3. **Start the server:**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:3000` (or your configured PORT).

## 📡 API Endpoints

### Health Check
- **GET** `/health` - Server health status

### Credits Management

#### Issue Credits
- **POST** `/api/credits/issue`
- **Description:** Mint new green hydrogen credits
- **Body:**
  ```json
  {
    "to": "0x1234567890123456789012345678901234567890",
    "volume": 1000
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Credit issued successfully",
    "data": {
      "tokenId": "1",
      "recipient": "0x1234567890123456789012345678901234567890",
      "volume": "1000",
      "transactionHash": "0x...",
      "blockNumber": 12345,
      "gasUsed": "150000"
    },
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
  ```

#### Get Credits for Address
- **GET** `/api/credits/:address`
- **Description:** Retrieve all credits owned by an address
- **Response:**
  ```json
  {
    "success": true,
    "message": "Credits retrieved successfully",
    "data": {
      "address": "0x1234567890123456789012345678901234567890",
      "balance": "2",
      "credits": [
        {
          "tokenId": "1",
          "volume": "1000",
          "owner": "0x1234567890123456789012345678901234567890"
        }
      ],
      "totalCredits": 1
    },
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
  ```

#### Get Contract Information
- **GET** `/api/credits/info/contract`
- **Description:** Get smart contract details
- **Response:**
  ```json
  {
    "success": true,
    "message": "Contract information retrieved successfully",
    "data": {
      "contractAddress": "0x5FbDB2315678afecb367f032d93F642f64180aa3",
      "totalSupply": "5",
      "network": "hardhat",
      "chainId": 31337
    },
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
  ```

### Transaction Monitoring

#### Get Transaction Events
- **GET** `/api/transactions?fromBlock=0&toBlock=latest&limit=100`
- **Description:** Fetch blockchain event logs
- **Query Parameters:**
  - `fromBlock` (optional): Starting block number
  - `toBlock` (optional): Ending block number or "latest"
  - `limit` (optional): Maximum number of events (default: 100, max: 1000)
- **Response:**
  ```json
  {
    "success": true,
    "message": "Transaction events retrieved successfully",
    "data": {
      "events": [
        {
          "type": "CreditMinted",
          "tokenId": "1",
          "to": "0x1234567890123456789012345678901234567890",
          "volume": "1000",
          "transactionHash": "0x...",
          "blockNumber": 12345,
          "timestamp": 1704067200
        }
      ],
      "totalEvents": 1,
      "returnedEvents": 1,
      "fromBlock": 0,
      "toBlock": "latest",
      "limit": 100
    },
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
  ```

#### Get Recent Transactions
- **GET** `/api/transactions/recent?limit=10`
- **Description:** Get most recent transactions
- **Query Parameters:**
  - `limit` (optional): Number of recent transactions (default: 10, max: 100)

#### Get Transaction by Hash
- **GET** `/api/transactions/:hash`
- **Description:** Get detailed transaction information
- **Response:**
  ```json
  {
    "success": true,
    "message": "Transaction details retrieved successfully",
    "data": {
      "hash": "0x...",
      "blockNumber": 12345,
      "blockHash": "0x...",
      "timestamp": 1704067200,
      "from": "0x...",
      "to": "0x...",
      "value": "0",
      "gasPrice": "20000000000",
      "gasLimit": "150000",
      "nonce": 0,
      "data": "0x...",
      "status": "success",
      "gasUsed": "150000",
      "cumulativeGasUsed": "150000",
      "effectiveGasPrice": "20000000000",
      "logs": []
    },
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
  ```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `RPC_URL` | Ethereum RPC endpoint | - | Yes |
| `NETWORK_ID` | Network chain ID | - | Yes |
| `CONTRACT_ADDRESS` | Deployed contract address | - | Yes |
| `PRIVATE_KEY` | Wallet private key for transactions | - | Yes |
| `ISSUER_ADDRESS` | Address with issuer role | - | Yes |
| `PORT` | Server port | 3000 | No |
| `NODE_ENV` | Environment mode | development | No |
| `LOG_LEVEL` | Logging level | info | No |

### Supported Networks

- **Hardhat Network** (Development)
- **Sepolia Testnet**
- **Ethereum Mainnet**
- **Any EVM-compatible network**

## 🛠️ Development

### Project Structure

```
├── contracts/              # Smart contracts (existing)
├── artifacts/              # Compiled contracts (existing)
├── scripts/                # Deployment scripts (existing)
├── index.js               # Main application
├── middleware/            # Express middleware
├── services/              # Business logic
├── controllers/           # Request handlers
├── routes/                # API routes
├── utils/                 # Utilities
├── logs/                  # Application logs
├── package.json           # Dependencies
├── env.example            # Environment template
└── README.md              # This file
```

### Available Scripts

```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm test           # Run tests (placeholder)
```

### Logging

The application uses Winston for structured logging:

- **Console logging** in development
- **File logging** in production
- **Error logs** stored in `logs/error.log`
- **Combined logs** stored in `logs/combined.log`
- **Log rotation** with 5MB file size limit

### Error Handling

The application includes comprehensive error handling:

- **Validation errors** (400)
- **Authentication errors** (401)
- **Authorization errors** (403)
- **Not found errors** (404)
- **Blockchain errors** (400/500)
- **Internal server errors** (500)

## 🔒 Security Considerations

### Production Deployment

1. **Environment Variables:**
   - Use strong, unique private keys
   - Store secrets securely (not in code)
   - Use environment-specific configurations

2. **Network Security:**
   - Use HTTPS in production
   - Configure CORS properly
   - Implement rate limiting
   - Add authentication/authorization

3. **Smart Contract Security:**
   - Audit smart contracts before deployment
   - Use multi-signature wallets for issuer role
   - Implement proper access controls

### API Security

- **Input Validation:** All inputs are validated
- **CORS:** Configured for cross-origin requests
- **Helmet:** Security headers enabled
- **Rate Limiting:** Consider implementing rate limiting
- **Authentication:** Add JWT or API key authentication

## 🧪 Testing

### Manual Testing

1. **Start the server:**
   ```bash
   npm run dev
   ```

2. **Test health endpoint:**
   ```bash
   curl http://localhost:3000/health
   ```

3. **Issue credits:**
   ```bash
   curl -X POST http://localhost:3000/api/credits/issue \
     -H "Content-Type: application/json" \
     -d '{"to":"0x1234567890123456789012345678901234567890","volume":1000}'
   ```

4. **Get credits for address:**
   ```bash
   curl http://localhost:3000/api/credits/0x1234567890123456789012345678901234567890
   ```

5. **Get transaction events:**
   ```bash
   curl http://localhost:3000/api/transactions
   ```

### Automated Testing

Add test files to test the API endpoints:

```bash
npm install --save-dev jest supertest
```

## 🚀 Deployment

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment-Specific Configurations

- **Development:** Use Hardhat network
- **Staging:** Use Sepolia testnet
- **Production:** Use Ethereum mainnet

## 📝 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📞 Support

For issues and questions:
- Create an issue in the repository
- Check the logs in `logs/` directory
- Verify environment configuration
- Ensure smart contract is deployed and accessible

---

**Note:** This backend is designed to work with the GreenHydrogenCredits smart contract. Ensure the contract is deployed and the issuer role is properly configured before using the API.
