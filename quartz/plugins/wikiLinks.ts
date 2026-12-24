import { posix } from "node:path"
import { visit } from "unist-util-visit"
import { VFile } from "vfile"
import { clone } from "../util/clone"
import { simplifySlug, slugifyFilePath, type FullSlug } from "../util/path"
import type { ProcessedContent } from "./vfile"
import type { QuartzTransformerPluginInstance } from "./types"

// Outline pages may refer to notes that haven't been published. Resolve them
// against the filtered collection, leaving the parser cache intact for --serve.
export function wikiLinks(...pages: string[]): QuartzTransformerPluginInstance {
  return {
    name: "WikiLinks",
    publishedContent(ctx, content) {
      const available = new Set<string>()
      for (const [, { data }] of content) {
        if (!data.slug) continue
        available.add(simplifySlug(data.slug))
        if (Array.isArray(data.aliases)) {
          for (const alias of data.aliases) {
            const target = alias.startsWith(".")
              ? posix.join(posix.dirname(data.slug), alias)
              : alias
            available.add(simplifySlug(target as FullSlug))
          }
        }
      }
      for (const path of ctx.allFiles) {
        if (!path.endsWith(".md")) available.add(simplifySlug(slugifyFilePath(path)))
      }
      return content.map((item): ProcessedContent => {
        const [tree, file] = item
        if (!file.data.slug || !pages.includes(file.data.slug)) return item
        const copy = clone(tree)
        const missing = new Set<string>()
        visit(copy, "element", (node) => {
          if (node.tagName !== "a") return
          const target = node.properties["data-slug"] ?? node.properties.dataSlug
          const href = node.properties.href
          if (typeof target !== "string" || typeof href !== "string" || href.startsWith("#")) return
          const slug = simplifySlug(target as FullSlug)
          if (available.has(slug)) return
          missing.add(slug)
          node.tagName = "span"
          node.properties = {}
        })
        const result = new VFile(file)
        result.data = { ...file.data, htmlAst: copy }
        if (Array.isArray(file.data.links)) {
          result.data.links = file.data.links.filter((link) => !missing.has(link))
        }
        return [copy, result]
      })
    },
  }
}
