#!/usr/bin/env node
/**
 *   node bin/jwt.js eyJhbGciOi...
 *   echo TOKEN | node bin/jwt.js
 *   node bin/jwt.js --file=token.txt
 */

import fs from "node:fs";
import { decodeJwt, expiryInfo } from "../src/inspect.js";

function usage() {
  console.log(`jwt-inspect-cli — decode JWT header/payload (no verification)

Usage:
  node bin/jwt.js <token>
  node bin/jwt.js --file=token.txt
  echo <token> | node bin/jwt.js

Flags:
  --json     Machine-readable output
  --help     Show help

WARNING: Does not verify signatures. Debug only.
`);
}

async function readToken() {
  const fileArg = process.argv.find((a) => a.startsWith("--file="));
  if (fileArg) {
    return fs.readFileSync(fileArg.slice(7), "utf8").trim();
  }
  const positional = process.argv.slice(2).find((a) => !a.startsWith("-"));
  if (positional) return positional.trim();

  // stdin
  if (!process.stdin.isTTY) {
    const chunks = [];
    for await (const c of process.stdin) chunks.push(c);
    return Buffer.concat(chunks).toString("utf8").trim();
  }
  return "";
}

async function main() {
  if (process.argv.includes("--help") || process.argv.includes("-h")) {
    usage();
    process.exit(0);
  }
  const json = process.argv.includes("--json");
  const token = await readToken();
  if (!token) {
    usage();
    process.exit(1);
  }

  const decoded = decodeJwt(token);
  const exp = expiryInfo(decoded.payload);
  const out = { ...decoded, timing: exp };

  if (json) {
    console.log(JSON.stringify(out, null, 2));
    return;
  }

  console.log("Header:");
  console.log(JSON.stringify(decoded.header, null, 2));
  console.log("\nPayload:");
  console.log(JSON.stringify(decoded.payload, null, 2));
  if (Object.keys(exp).length) {
    console.log("\nTiming:");
    console.log(JSON.stringify(exp, null, 2));
  }
  console.log("\nSignature (raw):", decoded.signature.slice(0, 32) + (decoded.signature.length > 32 ? "…" : ""));
  console.log("\n(no signature verification performed)");
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
