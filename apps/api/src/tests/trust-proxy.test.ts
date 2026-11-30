import { describe, it } from "node:test";
import assert from "node:assert";
import { createApp } from "../app.js";
describe("R-20: trust proxy", () => {
it("trusts one proxy when TRUST_PROXY=1", () => {
process.env.TRUST_PROXY = "1";
try {
assert.strictEqual(createApp().get("trust proxy"), 1);
} finally {
delete process.env.TRUST_PROXY;
}
});
it("trusts no proxy when TRUST_PROXY is not set", () => {
delete process.env.TRUST_PROXY;
assert.strictEqual(createApp().get("trust proxy"), false);
});
});
