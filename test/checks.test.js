import assert from "node:assert/strict"
import test from "node:test"
import { formatCount } from "../src/checks.js"

test("displays the number of checks", () => {
  assert.equal(formatCount(0), "0 vérification")
  assert.equal(formatCount(2), "2 vérifications")
})
