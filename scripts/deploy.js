const { ethers } = require("hardhat");
const fs = require("fs");

async function main() {
  console.log("Deploying GreenHydrogenCredits contract...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await deployer.provider.getBalance(deployer.address)).toString());

  // Contract parameters
  const contractName = "Green Hydrogen Credits";
  const contractSymbol = "GHCR";
  const issuerAddress = deployer.address; // You can change this to any address that should have issuer permissions

  // Deploy the contract
  const GreenHydrogenCredits = await ethers.getContractFactory("GreenHydrogenCredits");
  const greenHydrogenCredits = await GreenHydrogenCredits.deploy(
    contractName,
    contractSymbol,
    issuerAddress
  );

  await greenHydrogenCredits.waitForDeployment();
  const contractAddress = await greenHydrogenCredits.getAddress();

  console.log("GreenHydrogenCredits deployed to:", contractAddress);
  console.log("Contract name:", contractName);
  console.log("Contract symbol:", contractSymbol);
  console.log("Issuer address:", issuerAddress);

  // Verify the deployment
  console.log("\nVerifying deployment...");
  const deployedContract = await ethers.getContractAt("GreenHydrogenCredits", contractAddress);
  
  const name = await deployedContract.name();
  const symbol = await deployedContract.symbol();
  const hasIssuerRole = await deployedContract.hasRole(
    await deployedContract.ISSUER_ROLE(),
    issuerAddress
  );

  console.log("Contract name verification:", name);
  console.log("Contract symbol verification:", symbol);
  console.log("Issuer role verification:", hasIssuerRole);

  console.log("\nDeployment successful! 🎉");
  console.log("Contract address:", contractAddress);
  
  // Save deployment info
  const deploymentInfo = {
    contractAddress: contractAddress,
    contractName: contractName,
    contractSymbol: contractSymbol,
    issuerAddress: issuerAddress,
    network: "localhost",
    deployer: deployer.address,
    deploymentTime: new Date().toISOString()
  };

  fs.writeFileSync(
    "deployment-info.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
  console.log("Deployment info saved to deployment-info.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
