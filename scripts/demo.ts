// ts-node compatible script to read from deployed PriceConsumer
import { ethers } from "hardhat";
import { formatUnits } from "ethers";

async function main() {
  const args = process.argv.slice(2);
  const idx = args.findIndex((a) => a === "--address");
  const address = process.env.CONSUMER_ADDRESS || (idx >= 0 ? args[idx + 1] : undefined);
  if (!address) {
    console.error("Usage: npx hardhat run scripts/demo.ts --network somnia --address <DEPLOYED_CONSUMER_ADDRESS>");
    process.exit(1);
  }

  const consumerAbi = [
    "function getLatest() view returns (int256 price, uint256 updatedAt, uint8 decimals)"
  ];

  const provider = ethers.provider;
  const consumer = new ethers.Contract(address, consumerAbi, provider);

  const { price, updatedAt, decimals } = await consumer.getLatest();

  const normalized = Number(formatUnits(price, decimals));
  const date = new Date(Number(updatedAt) * 1000);

  console.log("== Somnia PriceConsumer Demo ==");
  console.log("Consumer:", address);
  console.log("Decimals:", decimals);
  console.log("Raw price (int):", price.toString());
  console.log("Updated at:", date.toISOString());
  console.log("Normalized price:", normalized.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 8 }));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
