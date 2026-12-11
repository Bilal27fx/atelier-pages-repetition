import assert from "node:assert/strict"
import test from "node:test"
import { bindCheckCounter, formatCount } from "../src/checks.js"

test("displays the number of checks", () => {
  assert.equal(formatCount(0), "0 vérification")
  assert.equal(formatCount(2), "2 vérifications")
})

test("increments the rendered count on each click", () => {
  const button = new EventTarget()
  const output = { textContent: "" }

  bindCheckCounter(button, output)
  assert.equal(output.textContent, "0 vérification")
  button.dispatchEvent(new Event("click"))
  assert.equal(output.textContent, "1 vérification")
  button.dispatchEvent(new Event("click"))
  assert.equal(output.textContent, "2 vérifications")
})
