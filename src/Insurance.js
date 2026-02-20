class MicroInsurance {
  constructor() {
    this.policies = new Map(); // address → policy info
    this.oracle = new (require("./Oracle"))();
    this.payouts = new Map(); // track who got paid
  }

  buyPolicy(holderAddress, city, premiumAmount = 0.05) {
    if (this.policies.has(holderAddress)) {
      throw new Error("Already has policy");
    }

    this.policies.set(holderAddress, {
      city,
      premiumPaid: premiumAmount,
      active: true,
      claimed: false,
    });

    console.log(
      `Policy bought for ${holderAddress} in ${city} (premium: ${premiumAmount} ETH)`,
    );
  }

  submitClaim(holderAddress, proofHash = "") {
    const policy = this.policies.get(holderAddress);
    if (!policy || !policy.active) throw new Error("No active policy");

    const weather = this.oracle.getWeather(policy.city);

    // Simple parametric rule: payout if drought (rain < 50mm)
    const triggerCondition = weather.drought;

    if (triggerCondition && !policy.claimed) {
      policy.claimed = true;
      this.payouts.set(holderAddress, 1.0); // 1 ETH payout example
      console.log(
        `CLAIM APPROVED! Paid 1 ETH to ${holderAddress} (proof: ${proofHash})`,
      );
    } else {
      console.log(
        `Claim for ${holderAddress} NOT eligible (rainfall: ${weather.rainfall_mm}mm)`,
      );
    }
  }

  getPolicy(holderAddress) {
    return this.policies.get(holderAddress);
  }

  getPayout(holderAddress) {
    return this.payouts.get(holderAddress) || 0;
  }
}

module.exports = MicroInsurance;
