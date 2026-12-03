import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { addition } from "../src/server.js";

describe("Tests unitaires", () => {
  it("additionne correctement deux nombres", () => {
    assert.equal(addition(2, 3), 5);
  });
});
