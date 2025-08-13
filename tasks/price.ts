import { task } from "hardhat/config";
import { formatUnits } from "ethers";

const aggAbi = [
  "function decimals() view returns (uint8)",
  "function description() view returns (string)",
  "function latestRoundData() view returns (uint80 roundId, int256 answer, uint256 startedAt, uint256 updatedAt, uint80 answeredInRound)"
];

task("price", "Reads price directly from an AggregatorV3 feed")
  .addParam("feed", "AggregatorV3 feed address (e.g., ETH/USD)")
  .setAction(async (args, hre) => {
    const feed = new hre.ethers.Contract(args.feed, aggAbi, hre.ethers.provider);
    const [decimals, desc, data] = await Promise.all([feed.decimals(), feed.description(), feed.latestRoundData()]);
    const answer = data.answer;
    const updatedAt = data.updatedAt;
    const normalized = Number(formatUnits(answer, decimals));
    console.log("Feed:", desc);
    console.log("Address:", args.feed);
    console.log("Decimals:", decimals);
    console.log("Raw answer:", answer.toString());
    console.log("Updated at:", new Date(Number(updatedAt) * 1000).toISOString());
    console.log("Normalized:", normalized.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 8 }));
  });
