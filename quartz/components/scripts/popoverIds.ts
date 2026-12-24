let previewSerial = 0

export function scopePopoverIds(html: Document) {
  // Cached previews can contain the same MathJax glyph IDs as one another.
  const glyphPrefix = `popover-svg-${++previewSerial}-`
  const glyphs = new Map<string, string>()
  html.querySelectorAll("svg defs [id]").forEach((el) => {
    glyphs.set(`#${el.id}`, glyphPrefix + el.id)
  })
  html.querySelectorAll("[id]").forEach((el) => {
    el.id = glyphs.get(`#${el.id}`) ?? `popover-internal-${el.id}`
  })
  html.querySelectorAll("svg use").forEach((use) => {
    for (const name of ["href", "xlink:href"]) {
      const ref = use.getAttributeNode(name)
      const target = ref && glyphs.get(ref.value)
      if (ref && target) ref.value = `#${target}`
    }
  })
}
