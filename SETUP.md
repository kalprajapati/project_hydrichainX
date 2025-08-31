# Green Hydrogen Credits API - Setup Guide

## 🎯 Quick Setup

### 1. Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Ethereum node running (Hardhat, Infura, etc.)
- Deployed GreenHydrogenCredits smart contract

### 2. Installation & Setup

```bash
# Install dependencies
npm install

# Create environment file (if not exists)
cp env.example .env

# Edit .env with your configuration
# See Configuration section below

# Start the server
npm run dev
```

### 3. Configuration

Edit `.env` file with your settings:

```env
# Ethereum Network Configuration
RPC_URL=http://127.0.0.1:8545          # Your Ethereum RPC URL
NETWORK_ID=31337                        # Network chain ID

# Contract Configuration
CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3  # Your deployed contract

# Wallet Configuration
PRIVATE_KEY=0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80  # Your private key
ISSUER_ADDRESS=0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266  # Address with issuer role

# Server Configuration
PORT=3000                               # API server port
NODE_ENV=development                    # Environment mode
LOG_LEVEL=info                          # Logging level
```

### 4. Available Commands

```bash
npm start          # Start production server
npm run dev        # Start development server with auto-reload
npm test           # Run API tests
npm run start:setup # Start with setup assistance
```

## 🔗 API Endpoints

### Core Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |
| POST | `/api/credits/issue` | Mint new credits |
| GET | `/api/credits/:address` | Get credits for address |
| GET | `/api/credits/info/contract` | Get contract information |
| GET | `/api/transactions` | Get transaction events |
| GET | `/api/transactions/recent` | Get recent transactions |
| GET | `/api/transactions/:hash` | Get transaction details |

### Example Usage

```bash
# Health check
curl http://localhost:3000/health

# Issue credits
curl -X POST http://localhost:3000/api/credits/issue \
  -H "Content-Type: application/json" \
  -d '{"to":"0x1234567890123456789012345678901234567890","volume":1000}'

# Get credits for address
curl http://localhost:3000/api/credits/0x1234567890123456789012345678901234567890

# Get transaction events
curl http://localhost:3000/api/transactions?limit=10
```

## 🧪 Testing

### Manual Testing
```bash
# Start the server
npm run dev

# In another terminal, run tests
npm test
```

### API Testing with curl
```bash
# Test all endpoints
curl http://localhost:3000/health
curl http://localhost:3000/api/credits/info/contract
curl http://localhost:3000/api/transactions
```

## 🐛 Troubleshooting

### Common Issues

1. **Connection Failed**
   - Check RPC_URL in .env
   - Ensure Ethereum node is running
   - Verify network connectivity

2. **Contract Not Found**
   - Verify CONTRACT_ADDRESS in .env
   - Ensure contract is deployed
   - Check network configuration

3. **Permission Denied**
   - Verify PRIVATE_KEY in .env
   - Ensure wallet has sufficient funds
   - Check issuer role permissions

4. **Port Already in Use**
   - Change PORT in .env
   - Kill existing process on port 3000

### Logs

Check application logs:
- Console output (development)
- `logs/combined.log` (all logs)
- `logs/error.log` (error logs only)

### Environment Validation

The application validates environment variables on startup. Check console output for any missing or invalid configurations.

## 🚀 Production Deployment

### Environment Variables for Production

```env
NODE_ENV=production
RPC_URL=https://mainnet.infura.io/v3/YOUR_PROJECT_ID
NETWORK_ID=1
CONTRACT_ADDRESS=0x...  # Your mainnet contract
PRIVATE_KEY=0x...       # Your production private key
ISSUER_ADDRESS=0x...    # Your issuer address
PORT=3000
LOG_LEVEL=warn
```

### Security Checklist

- [ ] Use HTTPS in production
- [ ] Configure CORS properly
- [ ] Implement rate limiting
- [ ] Add authentication/authorization
- [ ] Use secure private key storage
- [ ] Enable proper logging
- [ ] Set up monitoring

## 📞 Support

If you encounter issues:

1. Check the logs in `logs/` directory
2. Verify environment configuration
3. Ensure smart contract is deployed and accessible
4. Check network connectivity
5. Review the README.md for detailed documentation

---

**Note:** This backend requires a deployed GreenHydrogenCredits smart contract. Make sure the contract is deployed and the issuer role is properly configured before using the API.
