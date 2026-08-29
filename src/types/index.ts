export interface ProtocolStats {
  chainBlockNumber: bigint;
  chainTimestamp: bigint;
  genesisTimestamp: bigint;
  currentBlockIndex: bigint;
  tollRateBps: number;
  totalWork: bigint;
  targetWork: bigint;
  timeOffset: number;
  timeRemain: number;
}
