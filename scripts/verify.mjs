// Verify a hybrid-signed transaction on the QoreChain Diana testnet.
// Usage: node scripts/verify.mjs <tx-hash>
// Reads the public REST endpoint and prints the proof the Workshop 1 guide
// asks for: code 0, the PQCHybridSignature extension, and the
// pqc_hybrid_verify event with status "verified".
const hash = process.argv[2];
if (!hash) {
  console.error("Usage: node scripts/verify.mjs <tx-hash>");
  process.exit(1);
}
const url = `https://api-testnet.qore.host/cosmos/tx/v1beta1/txs/${hash}`;
const res = await fetch(url);
if (!res.ok) {
  console.error(`REST request failed: HTTP ${res.status} — the tx may not be final yet, wait 10s and retry.`);
  process.exit(1);
}
const data = await res.json();
const txResponse = data.tx_response ?? {};
console.log("tx:", txResponse.txhash ?? hash);
console.log("height:", txResponse.height ?? "(unknown)");
console.log("code:", txResponse.code, txResponse.code === 0 ? "(success)" : "(FAILED)");
const raw = JSON.stringify(data);
console.log("PQCHybridSignature extension present:", raw.includes("PQCHybridSignature"));
const events = txResponse.events ?? [];
const verify = events.filter((e) => e.type === "pqc_hybrid_verify");
if (verify.length === 0) {
  console.log("pqc_hybrid_verify event: NOT FOUND");
} else {
  console.log("pqc_hybrid_verify event:");
  console.log(JSON.stringify(verify, null, 2));
}
console.log("explorer (Testnet): https://explore.qore.network — search for the hash above");
