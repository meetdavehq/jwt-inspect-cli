import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { decodeJwt, encodeUnsigned, expiryInfo } from "../src/inspect.js";

describe("decodeJwt", () => {
  it("decodes header and payload", () => {
    const token = encodeUnsigned(
      { alg: "HS256", typ: "JWT" },
      { sub: "user-1", exp: 2000000000 }
    );
    // encodeUnsigned ends with empty sig — pad for 3 segments
    const full = token.endsWith(".") ? token + "sig" : token;
    const d = decodeJwt(full);
    assert.equal(d.header.alg, "HS256");
    assert.equal(d.payload.sub, "user-1");
  });

  it("rejects bad shape", () => {
    assert.throws(() => decodeJwt("a.b"), /3 segments/);
  });
});

describe("expiryInfo", () => {
  it("flags expired", () => {
    const info = expiryInfo({ exp: 1000 }, 2000);
    assert.equal(info.expired, true);
  });
});
