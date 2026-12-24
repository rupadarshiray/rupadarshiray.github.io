import { componentRegistry } from "./registry"
import type { QuartzComponent, QuartzComponentConstructor } from "./types"
import { i18n } from "../i18n"
import { resolveRelative, simplifySlug } from "../util/path"
import sidebarScript from "./scripts/sidebar-lists.inline"

type Options = { hideWhenEmpty?: boolean; layout?: string }
type Heading = { slug: string; text: string; depth: number }

const Contents: QuartzComponent = ({ fileData, cfg }) => {
  const entries = fileData.toc as Heading[] | undefined
  if (!entries?.length) return null
  const collapsed = Boolean(fileData.collapseToc)
  return (
    <div class="toc">
      <button
        type="button"
        class={collapsed ? "toc-header collapsed" : "toc-header"}
        aria-controls="toc-list"
        aria-expanded={!collapsed}
      >
        <h3>{i18n(cfg.locale).components.tableOfContents.title}</h3>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="fold"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <ul
        id="toc-list"
        class={collapsed ? "toc-content overflow collapsed" : "toc-content overflow"}
      >
        {entries.map(({ slug, text, depth }) => (
          <li key={slug} class={`depth-${depth}`}>
            <a href={`#${slug}`} data-for={slug}>
              {text}
            </a>
          </li>
        ))}
        <li class="overflow-end" aria-hidden="true" />
      </ul>
    </div>
  )
}

function backlinks({ hideWhenEmpty = true }: Options): QuartzComponent {
  return ({ fileData, cfg, allFiles, displayClass }) => {
    const slug = simplifySlug(fileData.slug!)
    const sources = allFiles.filter(
      (file) =>
        file.unlisted !== true &&
        file.slug &&
        Array.isArray(file.links) &&
        file.links.includes(slug),
    )
    if (!sources.length && hideWhenEmpty) return null
    const labels = i18n(cfg.locale).components.backlinks
    return (
      <div class={["backlinks", displayClass].filter(Boolean).join(" ")}>
        <h3>{labels.title}</h3>
        <ul id="backlinks-list" class="overflow">
          {sources.map((file) => (
            <li key={file.slug}>
              <a class="internal" href={resolveRelative(fileData.slug!, file.slug!)}>
                {file.frontmatter?.title ?? file.slug}
              </a>
            </li>
          ))}
          {!sources.length && <li>{labels.noBacklinksFound}</li>}
          <li class="overflow-end" aria-hidden="true" />
        </ul>
      </div>
    )
  }
}

// Replace every registry alias with the same factory before Quartz resolves layouts.
// Keep plugin styles, options, and the legacy (non-list) contents view.
export function installSidebarLists() {
  for (const source of ["table-of-contents", "backlinks"]) {
    const entry = componentRegistry.get(source)
    if (!entry) continue
    const original = entry.component as QuartzComponentConstructor<Options>
    const factory: QuartzComponentConstructor<Options> = (options = {}) => {
      const plugin = original(options)
      if (source === "table-of-contents" && options.layout === "legacy") return plugin
      const view = source === "backlinks" ? backlinks(options) : Contents
      const panel: QuartzComponent = (props) => view(props)
      panel.css = plugin.css
      panel.afterDOMLoaded = sidebarScript
      return panel
    }
    for (const [name, registration] of componentRegistry.getAll()) {
      if (registration.component === original) {
        componentRegistry.register(name, factory, registration.source, registration.manifest)
      }
    }
  }
}
