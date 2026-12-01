# QoreChain Quantum Pass — Build Before Q-Day

My entry for the **QoreChain Developer Fest "Build Before Q-Day"** (build.qorechain.io),
**Quantum Pass** level: a small app that sends one hybrid post-quantum transaction
on the QoreChain Diana testnet and reads it back from the chain.

- Fest: 4 Nov – 2 Dec 2026, submissions close **2 Dec 2026 23:59 UTC** (3 Dec 03:29 Tehran)
- Network: testnet `qorechain-diana` (EVM chain ID 9800)
- Method: the official Workshop 1 flow — `create-qorechain-dapp@latest` Hardhat template,
  `@qorechain/sdk` window helper, Counter contract from the scaffold.
- Testnet only. No mainnet, no real funds, no paid anything.

## What it does

1. A throwaway testnet account holds two keys: a classical secp256k1 key and a
   post-quantum ML-DSA-87 key (derived from a `QRC1` recovery code).
2. `pnpm window register` registers the ML-DSA-87 key on chain (one-time, ~0.09 QOR).
3. `pnpm window open` sends a **hybrid-signed** transaction (both keys) that opens a
   short EVM authorisation window (600 blocks, 5 txs). This is the Quantum Pass
   transaction: the chain checks both signatures and emits a `pqc_hybrid_verify`
   event with status `verified`.
4. `pnpm deploy:testnet` deploys the Counter contract inside that window.
5. `scripts/verify.mjs` reads the transaction back from the public REST endpoint
   and prints the proof (code 0, `PQCHybridSignature` extension, `pqc_hybrid_verify`).

## Status (1 Dec 2026, ~06:15 Tehran)

- [x] Project scaffolded with the official `create-qorechain-dapp@latest` (Hardhat template)
- [x] `pnpm test` passes locally: 2 passing (Counter starts at constructor value,
      increments and emits CountChanged)
- [x] Throwaway testnet account created (see below)
- [ ] **Faucet claim — the one step left before the on-chain transaction.**
      The Dashboard faucet needs a signed-in account, so this step is done in the
      browser (2 minutes). After the claim lands, run `pnpm window register`,
      `pnpm window open`, `pnpm deploy:testnet`, then `node scripts/verify.mjs <hash>`
      and paste the results into [Evidence](#evidence) below.
- [ ] Demo video (≤ 3 min) — script in `video-script.md`
- [ ] Submission on build.qorechain.io (needs the builder's GitHub/X sign-in)

## Testnet account (throwaway, testnet only)

| | |
|---|---|
| EVM address | `0xA193A39EE4Bbe4342DFD13D6A5E419Eedb574F8C` |
| QoreChain address | `qor15xf688hyh0jrgt0az0t2teqeamd4wnuvs73wpj` |
| Balance (1 Dec 2026) | 0 QOR — unfunded, awaiting the faucet claim |
| PQC key | not registered yet (needs funding first) |

The private key and the `QRC1` recovery code live only in the local `.env`
(which is gitignored and never committed). Anyone with them controls this
testnet-only account, which holds no real value.

## Get test QOR (faucet)

1. Open https://dashboard.qorechain.io/faucet in a browser and sign in.
2. Paste the `qor1...` address above into the address box.
3. Select **Request Tokens** and wait for **Tokens Sent!** (100 QOR, once per 24h).
4. Check the balance: `curl -s "https://api-testnet.qore.host/cosmos/bank/v1beta1/balances/qor15xf688hyh0jrgt0az0t2teqeamd4wnuvs73wpj"`

## Setup (from scratch)

Requires Node.js 22.13+ and pnpm 9+.

```bash
npx create-qorechain-dapp@latest qorechain-quantum-pass -t hardhat --network testnet --package-manager pnpm
cd qorechain-quantum-pass
pnpm install          # if pnpm blocks a build script: pnpm approve-builds esbuild, then pnpm install
pnpm test             # local tests, no chain involved
node make-key.mjs     # writes a fresh random PRIVATE_KEY into .env (run once)
pnpm window recovery-code   # prints a QRC1... code; paste it into .env as QORE_PQC_RECOVERY_CODE
pnpm window status    # shows account (0x... / qor1...), PQC key and window state
```

## Run (after funding)

```bash
pnpm window register   # registers the ML-DSA-87 key — prints: registered: <HASH>
pnpm window open       # hybrid-signed tx — prints: opened: <HASH> + window line
# wait ~10 seconds
pnpm build
pnpm deploy:testnet    # confirm with y — prints: CounterModule#Counter - 0x...
node scripts/verify.mjs <OPENED_HASH>   # prints the on-chain proof
```

Notes from the scaffold: opening a window advances the account's nonce — open
it first, then deploy, and give it ~10 seconds to settle before
`pnpm deploy:testnet` (otherwise Hardhat stops with HHE10402 and you run it
again). Opening replaces any earlier window. `pnpm window open` sizes the
window for transactions of up to 3,000,000 gas at a 250 gwei fee cap.

## Evidence

<!-- Fill in after the funded run. Do not invent values. -->

- Hybrid (window-open) transaction hash: _pending funding_
- Explorer link (Testnet): _pending funding_
- REST: `curl -s https://api-testnet.qore.host/cosmos/tx/v1beta1/txs/<HASH>`
- Expected proof: `tx_response.code` 0, `PQCHybridSignature` extension with a
  4,627-byte ML-DSA-87 signature next to the 64-byte secp256k1 signature, and a
  `pqc_hybrid_verify` event with `status` `verified`.
- Counter contract address: _pending funding_
- Deployed Counter transaction hash: _pending funding_

## Verify any hash by hand

```bash
curl -s https://api-testnet.qore.host/cosmos/tx/v1beta1/txs/<HASH> | jq '.tx_response.events[] | select(.type=="pqc_hybrid_verify")'
```

Explorer: https://explore.qore.network — switch the network selector to **Testnet**,
then search for the hash. The transaction page shows the signature security as
quantum-safe, verified on chain, ML-DSA-87 (FIPS 204).

## Project layout

```
contracts/Counter.sol          the contract
test/Counter.ts                tests (node:test + viem)
ignition/modules/Counter.ts    the deploy module
scripts/window.ts              the EVM window helper (pnpm window)
scripts/verify.mjs             reads a tx from REST and prints the hybrid proof
make-key.mjs                   writes a fresh random PRIVATE_KEY into .env (Workshop 1, step 3)
hardhat.config.ts              compiler settings and the QoreChain networks
```

## Notes

- The Quantum Pass level is defined by Workshop 1 in the official docs
  (docs.qorechain.io/build-before-qday/workshop-1): "This is exactly what the
  Quantum Pass level asks for." This project follows that guide step by step.
  The docs' QoreX-connection note applies to projects that are a wallet of their
  own; this project is a Hardhat command-line app, not a wallet, so the
  hybrid-signed transaction is sent through the official SDK window helper.
- `.env` is gitignored. Never commit keys, seed phrases or `.env` files.
- All chain reads use the public endpoints: REST `https://api-testnet.qore.host`,
  EVM JSON-RPC `https://evm-testnet.qore.host` (chain ID 9800), explorer
  `https://explore.qore.network`.

## Links

- Fest: https://build.qorechain.io
- Docs (Workshop 1): https://docs.qorechain.io/build-before-qday/workshop-1
- Faucet: https://dashboard.qorechain.io/faucet
- Example apps: https://github.com/qorechain/build-before-qday

## License

MIT — see `LICENSE`.
