// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@chainlink/contracts/src/v0.8/interfaces/AggregatorV3Interface.sol";

/**
 * @title PriceConsumer
 * @notice Minimal consumer that reads a Chainlink-style AggregatorV3 feed.
 * @dev Feed address is injected via constructor. Exposes helpers for price & decimals.
 */
contract PriceConsumer {
    AggregatorV3Interface internal priceFeed;

    constructor(address feedAddress) {
        require(feedAddress != address(0), "feed addr is zero");
        priceFeed = AggregatorV3Interface(feedAddress);
    }

    function getLatestPrice() external view returns (int256) {
        (, int256 price,,,) = priceFeed.latestRoundData();
        return price;
    }

    function getDecimals() external view returns (uint8) {
        return priceFeed.decimals();
    }

    function getLatest() external view returns (int256 price, uint256 updatedAt, uint8 decimals) {
    // Destructure into existing return variables (no explicit types inside the tuple)
    (, price,, updatedAt,) = priceFeed.latestRoundData();
    decimals = priceFeed.decimals();
    }

    /*function getLatest() external view returns (int256 price, uint256 updatedAt, uint8 decimals) {
        (, price,, uint256 timeStamp,) = priceFeed.latestRoundData();
        decimals = priceFeed.decimals();
        updatedAt = timeStamp;
    }*/
}
