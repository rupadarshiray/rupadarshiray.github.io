import type { QuartzPluginData } from "../plugins/vfile"
import type { PageTypePluginEntry } from "../plugins/types"
import { i18n } from "../i18n"
import { simplifySlug } from "../util/path"
import { byDateAndAlphabetical, PageList } from "./PageList"
import { componentRegistry } from "./registry"
import type { QuartzComponent } from "./types"

function isNote(page: QuartzPluginData) {
  return !/\.excalidraw(?:\.md)?$/i.test(page.relativePath ?? page.slug ?? "") &&
    !page.frontmatter?.["excalidraw-plugin"]
}

// Give the folder renderer the filtered file list so counts match the visible rows.
// Keep drawing pages available to embeds and other parts of the site.
export function filterFolderDrawings(pageTypes: PageTypePluginEntry[] = []) {
  const folder = pageTypes.find((entry) => entry.name === "FolderPage")
  if (!folder) return
  const original = folder.body
  folder.body = (options) => {
    const render = original(options)
    const filtered: QuartzComponent = (props) => {
      const allFiles = props.allFiles.filter(isNote)
      const ctx = { ...props.ctx, trie: undefined }
      return render({ ...props, allFiles, ctx })
    }
    return Object.assign(filtered, render)
  }
}

// Use the folder listing layout while keeping each plugin's placement and conditions.
export function installNoteLists() {
  for (const name of ["backlinks", "recent-notes"]) {
    const entry = componentRegistry.get(`@quartz-community/${name}`)
    if (!entry) continue
    const backlinks = name === "backlinks"
    const NoteList: QuartzComponent = (props) => {
      const slug = simplifySlug(props.fileData.slug!)
      const pages = props.allFiles.filter(
        (page) =>
          page.slug && page.unlisted !== true && isNote(page) &&
          (!backlinks || (Array.isArray(page.links) && page.links.includes(slug))),
      )
      if (!pages.length) return null
      const labels = i18n(props.cfg.locale).components
      return (
        <section class={["note-list", props.displayClass].filter(Boolean).join(" ")}>
          <h2>{backlinks ? labels.backlinks.title : labels.recentNotes.title}</h2>
          <PageList
            {...props}
            allFiles={pages}
            sort={byDateAndAlphabetical()}
            limit={backlinks ? undefined : 3}
          />
        </section>
      )
    }
    NoteList.displayName = backlinks ? "Backlinks" : "RecentNotes"
    NoteList.css = PageList.css
    componentRegistry.register(`@quartz-community/${name}`, NoteList, entry.source, entry.manifest)
  }
}
