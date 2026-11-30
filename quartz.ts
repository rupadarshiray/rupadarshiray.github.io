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
  textTransform(_ctx, src) {
    return src.toString().replace(
      /^([ \t]*)\$\$([^\r\n]+?)\$\$[ \t]*$/gm,
      (_match, indent: string, equation: string) =>
        `${indent}$$\n${indent}${equation.trim()}\n${indent}$$`,
    )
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
