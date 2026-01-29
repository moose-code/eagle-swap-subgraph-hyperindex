import {
  PancakeFactoryV2,
  PancakeFactoryV3,
  PancakePairV2,
  PancakePoolV3,
} from "generated";

// ============================================
// PancakeSwap V2 Factory Handlers
// ============================================

// Register dynamic Pair contracts when PairCreated event is emitted
PancakeFactoryV2.PairCreated.contractRegister(({ event, context }) => {
  context.addPancakePairV2(event.params.pair);
});

PancakeFactoryV2.PairCreated.handler(async ({ event, context }) => {
  const id = `${event.chainId}-${event.block.number}-${event.logIndex}`;

  context.PairCreatedEvent.set({
    id,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    token0: event.params.token0,
    token1: event.params.token1,
    pair: event.params.pair,
    pairIndex: event.params._3,
  });
});

// ============================================
// PancakeSwap V3 Factory Handlers
// ============================================

// Register dynamic Pool contracts when PoolCreated event is emitted
PancakeFactoryV3.PoolCreated.contractRegister(({ event, context }) => {
  context.addPancakePoolV3(event.params.pool);
});

PancakeFactoryV3.PoolCreated.handler(async ({ event, context }) => {
  const id = `${event.chainId}-${event.block.number}-${event.logIndex}`;

  context.PoolCreatedEvent.set({
    id,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    token0: event.params.token0,
    token1: event.params.token1,
    fee: BigInt(event.params.fee),
    tickSpacing: BigInt(event.params.tickSpacing),
    pool: event.params.pool,
  });
});

// ============================================
// PancakeSwap V2 Pair Handlers (Dynamic)
// ============================================

PancakePairV2.Sync.handler(async ({ event, context }) => {
  const id = `${event.chainId}-${event.block.number}-${event.logIndex}`;

  context.SyncEvent.set({
    id,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    reserve0: event.params.reserve0,
    reserve1: event.params.reserve1,
  });
});

PancakePairV2.Swap.handler(async ({ event, context }) => {
  const id = `${event.chainId}-${event.block.number}-${event.logIndex}`;

  context.SwapEvent.set({
    id,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    sender: event.params.sender,
    amount0In: event.params.amount0In,
    amount1In: event.params.amount1In,
    amount0Out: event.params.amount0Out,
    amount1Out: event.params.amount1Out,
    to: event.params.to,
  });
});

// ============================================
// PancakeSwap V3 Pool Handlers (Dynamic)
// ============================================

PancakePoolV3.Swap.handler(async ({ event, context }) => {
  const id = `${event.chainId}-${event.block.number}-${event.logIndex}`;

  context.SwapV3Event.set({
    id,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    sender: event.params.sender,
    recipient: event.params.recipient,
    amount0: event.params.amount0,
    amount1: event.params.amount1,
    sqrtPriceX96: event.params.sqrtPriceX96,
    liquidity: event.params.liquidity,
    tick: BigInt(event.params.tick),
  });
});
