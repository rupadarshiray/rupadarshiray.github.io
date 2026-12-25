import test from "node:test"
import assert from "node:assert/strict"
import { fromHtml } from "hast-util-from-html"
import type { Element } from "hast"
import { wikiLinks } from "./wikiLinks"
import { defaultProcessedContent } from "./vfile"
import type { BuildCtx } from "../util/ctx"
import type { FullSlug, SimpleSlug } from "../util/path"

const apply = wikiLinks("wiki/index").publishedContent!
const ctx = { allFiles: ["wiki/index.md", "draft.md", "paper.pdf"] } as unknown as BuildCtx
function page(slug: string) {
  return defaultProcessedContent({ slug: slug as FullSlug })
}

test("unpublished wiki links stay readable and are excluded from the graph until published", () => {
  const outline = page("wiki/index")
  outline[0] = fromHtml('<a href="../new-topic#intro" data-slug="new-topic"><em>Topic</em></a>', {
    fragment: true,
  })
  outline[1].data.links = ["new-topic" as SimpleSlug]
  const [[hidden, hiddenFile]] = apply(ctx, [outline])
  const label = hidden.children[0] as Element
  assert.equal(label.tagName, "span")
  assert.deepEqual(label.properties, {})
  assert.deepEqual(label.children, (outline[0].children[0] as Element).children)
  assert.deepEqual(hiddenFile.data.links, [])
  assert.equal(hiddenFile.data.htmlAst, hidden)
  const [[shown, shownFile]] = apply(ctx, [outline, page("new-topic")])
  assert.deepEqual(shown, outline[0])
  assert.equal((shown.children[0] as Element).properties.href, "../new-topic#intro")
  assert.deepEqual(shownFile.data.links, ["new-topic"])
  assert.deepEqual(apply(ctx, [outline])[0][0], hidden)
})

test("published pages, aliases, assets, fragments and external links survive filtering", () => {
  const outline = page("wiki/index")
  const published = page("guides/index")
  published[1].data.aliases = ["guides/old" as FullSlug]
  outline[0] = fromHtml(
    `<a href="../guides/" data-slug="guides/index">guides</a>
    <a href="../guides/old" data-slug="guides/old">alias</a>
    <a href="../paper.pdf" data-slug="paper.pdf">paper</a>
    <a href="#intro">intro</a><a href="https://example.com">external</a>`,
    { fragment: true },
  )
  assert.deepEqual(apply(ctx, [outline, published])[0][0], outline[0])
})

test("filtered drafts are unavailable even if the source exists, and other pages are untouched", () => {
  const outline = page("wiki/index")
  const other = page("other")
  outline[0] = other[0] = fromHtml('<a data-slug="draft" href="../draft">Draft</a>', {
    fragment: true,
  })
  const [filtered, unchanged] = apply(ctx, [outline, other])
  assert.equal((filtered[0].children[0] as Element).tagName, "span")
  assert.equal(unchanged, other)
  assert.equal((other[0].children[0] as Element).properties.href, "../draft")
})
