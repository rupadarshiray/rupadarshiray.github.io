import { test } from "node:test"
import assert from "node:assert/strict"
import { parseHTML } from "linkedom"
import { scopePopoverIds } from "./popoverIds"

function preview() {
  return parseHTML(`<html><body><h2 id="topic">Heading</h2>
    <mjx-container><svg xmlns:xlink="http://www.w3.org/1999/xlink">
      <defs><path id="MJX-1-TEX-N-49" d="M1 2L3 4"/><path id="MJX-1-TEX-N-73" /></defs>
      <g><use xlink:href="#MJX-1-TEX-N-49"/><use href="#MJX-1-TEX-N-73"/>
      <use href="#MJX-1-TEX-N-49" xlink:href="#MJX-1-TEX-N-49"/></g>
    </svg></mjx-container></body></html>`).document
}

test("popup glyphs resolve to the original paths for both SVG reference formats", () => {
  const doc = preview()
  const [first, second] = doc.querySelectorAll("path")
  const [legacy, modern, both] = doc.querySelectorAll("use")
  scopePopoverIds(doc)
  assert.notEqual(first.id, "MJX-1-TEX-N-49")
  assert.equal(legacy.getAttribute("xlink:href"), "#" + first.id)
  assert.equal(modern.getAttribute("href"), "#" + second.id)
  assert.equal(both.getAttribute("href"), "#" + first.id)
  assert.equal(both.getAttribute("xlink:href"), "#" + first.id)
  assert.equal(first.getAttribute("d"), "M1 2L3 4")
  assert.ok(doc.getElementById("popover-internal-topic"))
})

test("two cached previews with identical MathJax IDs resolve independently of the host", () => {
  const host = preview()
  for (let i = 0; i < 2; i++) {
    const doc = preview()
    scopePopoverIds(doc)
    host.body.append(doc.querySelector("mjx-container")!)
  }
  const ids = [...host.querySelectorAll("path")].map((p) => p.id)
  assert.equal(new Set(ids).size, 6)
  for (const svg of host.querySelectorAll("svg")) {
    for (const use of svg.querySelectorAll("use")) {
      const ref = use.getAttribute("href") ?? use.getAttribute("xlink:href")!
      assert.ok(svg.contains(host.getElementById(ref.slice(1))))
    }
  }
})

test("popup scoping leaves external SVG assets, missing targets and ordinary links alone", () => {
  const doc = preview()
  doc.body.insertAdjacentHTML(
    "beforeend",
    '<svg><use href="sprite.svg#MJX-1-TEX-N-49"/><use xlink:href="#outside"/></svg><a href="/page#topic">source</a>',
  )
  scopePopoverIds(doc)
  const uses = doc.querySelectorAll("use")
  assert.equal(uses[3].getAttribute("href"), "sprite.svg#MJX-1-TEX-N-49")
  assert.equal(uses[4].getAttribute("xlink:href"), "#outside")
  assert.equal(doc.querySelector("a")!.getAttribute("href"), "/page#topic")
})
