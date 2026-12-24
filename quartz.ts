import {
  loadQuartzConfig,
  loadQuartzLayout,
} from "./quartz/plugins/loader/config-loader"
import remarkFootnotesExtra from "remark-footnotes-extra"
import basesMasonryScript from "./quartz/components/scripts/bases-masonry.inline"
import { visit } from "unist-util-visit"
import type { BuildCtx } from "./quartz/util/ctx"
import type { TreeTransform } from "./quartz/plugins/types"
import { installSidebarLists } from "./quartz/components/SidebarLists"
import { wikiLinks } from "./quartz/plugins/wikiLinks"

const config = await loadQuartzConfig(undefined, installSidebarLists)
config.plugins.transformers.push(wikiLinks("wiki/index"))

const layoutBasesCards: TreeTransform = (root) => {
  visit(root, "element", (node) => {
    const { className, style, ariaLabel } = node.properties
    if (!Array.isArray(className) || typeof style !== "string") return

    if (className.includes("bases-cards")) {
      // Carry the view's cardSize over from its grid columns to its masonry columns.
      node.properties.style = style.replace(
        /grid-template-columns:\s*repeat\(auto-fill,\s*minmax\(min\(([\d.]+px),\s*100%\),\s*1fr\)\)/,
        "--bases-card-width:$1",
      )
      return
    }

    if (
      !className.includes("bases-card-cover") ||
      !/background-size:\s*contain(?:;|$)/.test(style)
    ) {
      return
    }

    // Bases emits a fixed-ratio background. A real image supplies its own height.
    const url = /background-image:\s*url\("((?:\\.|[^"\\])*)"\)/.exec(style)?.[1]
    if (!url) return

    const src = url.replace(/\\(?:a |(["\\]))/g, (_, escaped) => escaped ?? "\n")
    node.properties = { className }
    node.children = [
      {
        type: "element",
        tagName: "img",
        properties: {
          className: ["bases-card-image"],
          src,
          alt: typeof ariaLabel === "string" ? ariaLabel : "",
        },
        children: [],
      },
    ]
  })
}

const basesPage = config.plugins.pageTypes?.find((plugin) => plugin.name === "BasesPage")
const basesTransforms = basesPage?.treeTransforms as
  | ((ctx: BuildCtx) => TreeTransform[])
  | undefined
if (basesPage && basesTransforms) {
  basesPage.treeTransforms = (ctx: BuildCtx) => [
    ...basesTransforms.call(basesPage, ctx),
    layoutBasesCards,
  ]
}

config.plugins.transformers.push(
  {
    name: "BasesMasonry",
    externalResources() {
      return {
        js: [
          {
            loadTime: "afterDOMReady",
            contentType: "inline",
            script: basesMasonryScript,
            spaPreserve: true,
          },
        ],
      }
    },
  },
  {
    name: "InlineFootnotes",
    markdownPlugins() {
      return [remarkFootnotesExtra]
    },
  },
)

config.plugins.transformers.unshift({
  name: "FixBlockLatex",

  markdownPlugins() {
    return [
      () => (tree: any, file: any) => {
        const source = String(file.value)

        function transform(parent: any) {
          if (!Array.isArray(parent.children)) return

          parent.children = parent.children.flatMap((node: any, index: number) => {
            if (node.type !== "paragraph") {
              transform(node)
              return [node]
            }

            const result: any[] = []
            let buffer: any[] = []
            const firstChild = node.children[0]
            const calloutTitleLine =
              parent.type === "blockquote" &&
              index === 0 &&
              firstChild?.type === "text" &&
              /^\[![\w-]+\|?(?:.+?)?\][+-]?/.test(firstChild.value.split("\n", 1)[0])
                ? firstChild.position?.start.line
                : undefined

            function flush() {
              if (
                buffer.length === 1 &&
                buffer[0].type === "text" &&
                !buffer[0].value.trim()
              ) {
                buffer = []
                return
              }

              if (buffer.length > 0) {
                result.push({
                  type: "paragraph",
                  children: buffer,
                })
              }

              buffer = []
            }

            for (const child of node.children) {
              const start = child.position?.start?.offset
              const end = child.position?.end?.offset

              const raw =
                start !== undefined && end !== undefined
                  ? source.slice(start, end)
                  : ""

              if (
                child.type === "inlineMath" &&
                raw.startsWith("$$") &&
                raw.endsWith("$$")
              ) {
                if (
                  calloutTitleLine !== undefined &&
                  child.position.start.line === calloutTitleLine &&
                  child.position.end.line === calloutTitleLine
                ) {
                  // The callout transformer serializes its title as a paragraph.
                  // A code node can remain inside it and still request display math.
                  child.data = {
                    ...child.data,
                    hProperties: {
                      ...child.data?.hProperties,
                      className: ["language-math", "math-display"],
                    },
                  }
                  buffer.push(child)
                  continue
                }

                flush()

                result.push({
                  type: "math",
                  value: child.value.trim(),
                  meta: null,
                  data: {
                    hName: "pre",
                    hChildren: [
                      {
                        type: "element",
                        tagName: "code",
                        properties: {
                          className: [
                            "language-math",
                            "math-display",
                          ],
                        },
                        children: [
                          {
                            type: "text",
                            value: child.value.trim(),
                          },
                        ],
                      },
                    ],
                  },
                })
              } else {
                buffer.push(child)
              }
            }

            flush()
            return result
          })
        }

        transform(tree)
      },
    ]
  },
})

export default config

export const layout = await loadQuartzLayout()

// export const layout = await loadQuartzLayout({
//   defaults: {
//     afterBody: [
//       ExternalPlugin.Comments({
//         provider: "giscus",
//         options: {
//           // Other options...
//           themeUrl: "https://rupadarshiray.github.io/static/giscus",
//           lightTheme: "light",
//           darkTheme: "dark",
//         },
//       }),
//     ],
//   },
// })
