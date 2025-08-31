# Green Hydrogen Credits Frontend

This is the frontend application for the Green Hydrogen Credits system. It has been configured to use dummy data instead of the blockchain backend for demonstration purposes.

## Features

- **Dashboard**: Overview of system status, contract info, and recent transactions
- **Issue Credits**: Mint new green hydrogen credits (simulated)
- **View Credits**: Display credits owned by a specific address
- **Transactions**: Monitor all transaction events with filtering
- **Contract Info**: View smart contract details and status

## Dummy Data

The application now uses mock data instead of connecting to the blockchain backend:

- **Mock Credits**: Pre-populated with sample credit tokens
- **Mock Transactions**: Sample transaction history with different event types
- **Mock Contract Info**: Simulated contract details
- **API Simulation**: All API calls are simulated with realistic delays

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

## Available Scripts

- `npm start` - Start the development server
- `npm build` - Build the app for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (not recommended)

## Dummy Data Structure

### Credits
- Sample credit tokens with realistic token IDs
- Various volumes (750kg, 1000kg, 2500kg)
- Different owner addresses

### Transactions
- **CreditIssued**: New credits being minted
- **CreditTransferred**: Credits being transferred between addresses
- **CreditBurned**: Credits being destroyed

### Contract Info
- Mock contract address
- Simulated total supply
- Network information
- Mode indicator showing "mock" status

## Customization

To modify the dummy data:

1. Edit `src/services/dummyData.ts`
2. Update the mock arrays and objects
3. Modify the simulation delays if needed
4. Add new transaction types or credit data

## Backend Integration

When you're ready to connect to the real backend:

1. Restore the original `src/services/api.ts` file
2. Ensure the backend server is running
3. Update environment variables if needed
4. Remove the dummy data imports

## Technologies Used

- React 18 with TypeScript
- React Router for navigation
- Tailwind CSS for styling
- Heroicons for icons
- Axios for HTTP requests (currently disabled)

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── services/           # API and data services
├── types/              # TypeScript type definitions
├── App.tsx             # Main application component
└── index.tsx           # Application entry point
```

## Troubleshooting

- **Port conflicts**: If port 3000 is busy, the app will automatically use the next available port
- **Build errors**: Ensure all dependencies are properly installed
- **Type errors**: Check TypeScript configuration and type definitions

## License

This project is part of the Green Hydrogen Credits system.
