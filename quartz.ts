import {
  loadQuartzConfig,
  loadQuartzLayout,
} from "./quartz/plugins/loader/config-loader"
import remarkFootnotesExtra from "remark-footnotes-extra"

const config = await loadQuartzConfig()

config.plugins.transformers.push({
  name: "InlineFootnotes",
  markdownPlugins() {
    return [remarkFootnotesExtra]
  },
})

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
