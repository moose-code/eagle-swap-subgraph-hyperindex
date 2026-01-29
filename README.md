# Eagle Swap HyperIndex Indexer

An Envio HyperIndex indexer for PancakeSwap V2 and V3 on BSC (BNB Smart Chain).

This is a **boilerplate indexer** that captures all events and saves raw event data. Handler logic can be easily added to compute derived data, aggregations, or custom business logic.

## Indexed Events

**PancakeSwap V2 Factory:**
- `PairCreated` - New trading pair creation

**PancakeSwap V3 Factory:**
- `PoolCreated` - New V3 pool creation

**PancakeSwap V2 Pairs (Dynamic):**
- `Sync` - Reserve updates
- `Swap` - Token swaps

**PancakeSwap V3 Pools (Dynamic):**
- `Swap` - V3 token swaps

## Getting Started

1. Get a free HyperSync API key from https://envio.dev/app/api-tokens

2. Install dependencies:
```bash
pnpm install
```

3. Generate types:
```bash
pnpm codegen
```

4. Run the indexer:
```bash
pnpm dev
```

Visit http://localhost:8080 for the GraphQL Playground (password: `testing`).

## Documentation

- [Envio HyperIndex Docs](https://docs.envio.dev)

## Pre-requisites

- [Node.js v22+ (v24 recommended)](https://nodejs.org/en/download/current)
- [pnpm](https://pnpm.io/installation)
- [Docker](https://www.docker.com/products/docker-desktop/) or [Podman](https://podman.io/)
