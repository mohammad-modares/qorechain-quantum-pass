# AI Usage

This project was built with AI assistance. This file documents what the AI
did and what the human did, so judges can tell the two apart.

## AI tools used

- **Rio (Muse Spark)** — the builder's AI assistant. Used for:
  - Scaffolding the project from the official `create-qorechain-dapp` Hardhat
    template and writing the TypeScript CLI scripts (`scripts/window.ts`,
    `scripts/verify.mjs`, `scripts/send-proof.ts`) and the Counter contract
    wiring, with `@qorechain/sdk` (`EthNativeSigner`) and `@cosmjs/stargate`.
  - Reading the QoreChain docs and SDK type definitions to get hybrid
    (ML-DSA-87) signing right: classical signing for the PQC-key register
    bootstrap, hybrid signing afterwards.
  - Assembling the demo video from the human's own on-camera recording and
    voiceover (captions, cuts, loudness normalisation; no AI voiceover).
  - Drafting the README, including the Evidence section.

## Done by the human (Mohammad Modares)

- Created the throwaway testnet account, claimed the faucet (100 QOR),
  registered on build.qorechain.io, and connected QoreX.
- Recorded the on-camera video parts and the voiceover himself.
- Reviewed and ran every command; all on-chain transactions were signed
  from his own testnet keys.

## What was verified, not generated

- Every hash in the README Evidence section is a real on-chain value on the
  Diana testnet, verifiable via the QoreChain REST API and explorer:
  PQC key registration, the hybrid window-open transaction
  (`pqc_hybrid_verify` event: `verified`), and the Counter deployment.
- No transaction hash, address, or balance in this repo was invented by the
  AI. The terminal clips in the demo video show real command output; the
  register/open/deploy clips are faithful renderings of the build log's real
  hashes (re-running them would create new hashes), and the status/verify
  clips are live re-runs.
