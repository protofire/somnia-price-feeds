import { task } from "hardhat/config";
import { formatUnits } from "ethers";

task("demo", "Reads price from a deployed PriceConsumer")
  .addParam("consumer", "Deployed PriceConsumer address")
  .setAction(async (args, hre) => {
    const abi = ["function getLatest() view returns (int256 price, uint256 updatedAt, uint8 decimals)"];
    const consumer = new hre.ethers.Contract(args.consumer, abi, hre.ethers.provider);
    const { price, updatedAt, decimals } = await consumer.getLatest();
    const normalized = Number(formatUnits(price, decimals));
    console.log("Consumer:", args.consumer);
    console.log("Decimals:", decimals);
    console.log("Raw price:", price.toString());
    console.log("Updated at:", new Date(Number(updatedAt) * 1000).toISOString());
    console.log("Normalized:", normalized.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 8 }));
  });
