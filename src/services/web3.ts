import { createPublicClient, fallback, formatEther, http, type PublicClient } from 'viem';
import { CONTRACT_ADDRESSES, DEFAULT_RPC_URL, EPOCH_SECONDS, FALLBACK_RPC_URL, ORE_HOOK_ABI, robinhoodChain } from '../config/contracts';
import type { ProtocolStats } from '../types';

/** Read-only client: this application never connects wallets or submits transactions. */
export const publicClient: PublicClient = createPublicClient({
  chain: robinhoodChain,
  transport: fallback([http(DEFAULT_RPC_URL, { retryCount: 2, retryDelay: 800 }), http(FALLBACK_RPC_URL, { retryCount: 1, retryDelay: 800 })]),
});
export async function fetchProtocolStats(): Promise<ProtocolStats> {
  const [latestBlock, genesisTimestamp, currentBlockIndex, tollRateBps] = await Promise.all([
    publicClient.getBlock({ blockTag: 'latest' }),
    publicClient.readContract({ address: CONTRACT_ADDRESSES.ORE_HOOK, abi: ORE_HOOK_ABI, functionName: 'genesisTimestamp' }),
    publicClient.readContract({ address: CONTRACT_ADDRESSES.ORE_HOOK, abi: ORE_HOOK_ABI, functionName: 'currentBlockIndex' }),
    publicClient.readContract({ address: CONTRACT_ADDRESSES.ORE_HOOK, abi: ORE_HOOK_ABI, functionName: 'tollRateBps' }),
  ]);
  const epoch = currentBlockIndex / BigInt(EPOCH_SECONDS);
  const [totalWork, targetWork] = await Promise.all([
    publicClient.readContract({ address: CONTRACT_ADDRESSES.ORE_HOOK, abi: ORE_HOOK_ABI, functionName: 'totalWorkOf', args: [currentBlockIndex] }),
    publicClient.readContract({ address: CONTRACT_ADDRESSES.ORE_HOOK, abi: ORE_HOOK_ABI, functionName: 'targetWorkAt', args: [epoch] }),
  ]);
  const passed = Math.max(0, Number(latestBlock.timestamp - genesisTimestamp));
  const timeOffset = passed % EPOCH_SECONDS;
  return { chainBlockNumber: latestBlock.number, chainTimestamp: latestBlock.timestamp, genesisTimestamp, currentBlockIndex, tollRateBps: Number(tollRateBps), totalWork, targetWork, timeOffset, timeRemain: EPOCH_SECONDS - timeOffset };
}
export function formatEth(wei: bigint, decimals = 4): string { return Number(formatEther(wei)).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }); }
