const MicroInsurance = require("./Insurance");

const insurance = new MicroInsurance();

console.log("=== Micro-Insurance Demo ===\n");

// Buy policies
insurance.buyPolicy("0xFarmerColombo", "Colombo");
insurance.buyPolicy("0xFarmerKandy", "Kandy");

// Simulate bad weather in Kandy
insurance.oracle.update("Kandy", 30, 35); // low rain → drought
insurance.oracle.update("Colombo", 100, 30); // low rain → drought

// Claims
insurance.submitClaim("0xFarmerColombo"); // should NOT pay
insurance.submitClaim("0xFarmerKandy", "ipfs://QmProofOfDroughtPhoto"); // should pay

console.log("\nFinal status:");
console.log("Farmer Colombo:", insurance.getPolicy("0xFarmerColombo"));
console.log("Farmer Kandy:", insurance.getPolicy("0xFarmerKandy"));
console.log("Farmer Kandy payout:", insurance.getPayout("0xFarmerKandy"));
console.log("Farmer Colombo payout:", insurance.getPayout("0xFarmerColombo"));
