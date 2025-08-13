import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("PriceConsumerModule", (m) => {
  // Default to ETH/USD feed on Somnia Testnet (verify from docs if needed)
  const feedAddress = m.getParameter(
    "feedAddress",
    "0xd9132c1d762D432672493F640a63B758891B449e"
  );

  const consumer = m.contract("PriceConsumer", [feedAddress]);
  return { consumer };
});
