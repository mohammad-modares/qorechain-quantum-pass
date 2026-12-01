# QoreChain Quantum Pass — demo video script (v1)

- **Format:** on-camera intro + screen recording, English, ~2 minutes spoken
  (~260 words). Record AFTER the faucet claim lands, so every on-screen value
  is real and on-chain. Do not read any hash or address from memory — show the
  terminal and the explorer live.
- **Repo:** https://github.com/mohammad-modares/qorechain-quantum-pass
- **Network:** QoreChain Diana testnet only (chain ID 9800). Nothing on mainnet.

## Script

**[0:00 – on camera]**
"Hi, I'm Mohammad Modares. This is my Quantum Pass entry for the QoreChain
Developer Fest, Build Before Q-Day. The idea is simple: one day, a quantum
computer could break the signatures we use today. QoreChain answers that by
signing every transaction twice — once with a classical key, and once with a
post-quantum key."

**[0:25 – screen: terminal, `pnpm window status`]**
"My account has two keys. The classical one, and an ML-DSA-87 post-quantum key
— that's the NIST standard. First I register the post-quantum key on chain."

**[0:40 – screen: `pnpm window register`, show `registered: <HASH>`]**
"That is a one-time step. Now the important part: I open an authorisation
window with a hybrid-signed transaction — both keys sign the same message."

**[0:55 – screen: `pnpm window open`, show `opened: <HASH>`]**
"This transaction is the heart of the entry. The chain checks both signatures
before it lets my normal transactions through."

**[1:10 – screen: `pnpm deploy:testnet`, show `CounterModule#Counter - 0x...`]**
"Inside that window I deploy a small Counter contract — it stores one number
and adds one. Then I read the hybrid transaction back from the public API."

**[1:25 – screen: `node scripts/verify.mjs <HASH>` + explorer on Testnet]**
"Code zero — success. The PQCHybridSignature extension is there, and the
pqc_hybrid_verify event says verified. The explorer shows the same: quantum-safe,
verified on chain."

**[1:45 – on camera]**
"That's the whole entry: a real hybrid-signed transaction, verified on the
QoreChain testnet. The code, the addresses and the transaction hash are all in
the public repo linked below. Thanks for watching."

## Recording notes

- Record the terminal parts only after the faucet claim has landed and the
  register/open/deploy run has succeeded — the hashes on screen must be the
  real ones (fill them into the README Evidence section first).
- Keep the explorer on **Testnet** when you search the hash.
- If a command fails on camera, say so honestly and show the retry — do not
  cut around a failure and pretend it worked.
- Upload Public to blackatlas, ≤ 3 minutes.
