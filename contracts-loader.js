/* Load the generated v3 contract module and publish it as the frontend SSOT. */
import {
  MRNAX_CONTRACTS,
  MRNAX_CONTRACTS_SHA256,
  METRIC_DIRECTION,
  METRIC_REGISTRY,
} from "./contracts.generated.js";

const root = typeof window !== "undefined" ? window : globalThis;
root.MRNAX_CONTRACTS = MRNAX_CONTRACTS;
root.MRNAX_CONTRACTS_SHA256 = MRNAX_CONTRACTS_SHA256;
root.METRIC_REGISTRY = METRIC_REGISTRY;
root.METRIC_DIRECTION = METRIC_DIRECTION;
if (typeof root.dispatchEvent === "function" && typeof Event === "function") {
  root.dispatchEvent(new Event("mrnax-contracts-ready"));
}
