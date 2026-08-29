import { defineChain, parseAbi } from 'viem';

/** Public read-only reference configuration; users must verify third-party endpoints independently. */
export const ROBINHOOD_CHAIN_ID = 4663;
export const EPOCH_SECONDS = 600;
export const DEFAULT_RPC_URL = 'https://rpc.mainnet.chain.robinhood.com';
export const FALLBACK_RPC_URL = 'https://rpc.robinhood.com';
export const robinhoodChain = defineChain({
  id: ROBINHOOD_CHAIN_ID,
  name: 'Robinhood Chain',
  nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
  rpcUrls: { default: { http: [DEFAULT_RPC_URL, FALLBACK_RPC_URL] } },
});
export const CONTRACT_ADDRESSES = { ORE_HOOK: '0x8A54Af70908A9E2d1ea09cDaD66358e758E3E0Cc' as `0x${string}` };
export const ORE_HOOK_ABI = parseAbi([
  'function genesisTimestamp() view returns (uint256)',
  'function currentBlockIndex() view returns (uint256)',
  'function tollRateBps() view returns (uint16)',
  'function totalWorkOf(uint256 blockIndex) view returns (uint256)',
  'function targetWorkAt(uint256 epoch) view returns (uint256)',
]);
