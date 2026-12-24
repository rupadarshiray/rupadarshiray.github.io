// The inline loader exports the bundled browser script as text.
export default ""

let disposeSidebar = () => {}
function setupSidebarLists() {
  disposeSidebar()
  const events = new AbortController()
  const observers: IntersectionObserver[] = []
  for (const list of document.querySelectorAll<HTMLElement>("#toc-list, #backlinks-list")) {
    const end = list.querySelector(".overflow-end")
    if (!end) continue
    const observer = new IntersectionObserver(
      ([entry]) => {
        list.classList.toggle("gradient-active", !entry.isIntersecting)
      },
      { root: list },
    )
    observer.observe(end)
    observers.push(observer)
  }

  const button = document.querySelector<HTMLButtonElement>('.toc-header[aria-controls="toc-list"]')
  const contents = document.getElementById("toc-list")
  if (button && contents) {
    button.addEventListener(
      "click",
      () => {
        const collapsed = contents.classList.toggle("collapsed")
        button.classList.toggle("collapsed", collapsed)
        button.setAttribute("aria-expanded", String(!collapsed))
      },
      { signal: events.signal },
    )
    const links = new Map(
      Array.from(contents.querySelectorAll<HTMLAnchorElement>("a[data-for]"), (a) => [
        a.dataset.for,
        a,
      ]),
    )
    const headings = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        links
          .get(entry.target.id)
          ?.classList.toggle(
            "in-view",
            entry.boundingClientRect.top < (entry.rootBounds?.bottom ?? window.innerHeight),
          )
      }
    })
    for (const id of links.keys()) {
      const heading = id && document.getElementById(id)
      if (heading) headings.observe(heading)
    }
    observers.push(headings)
  }
  disposeSidebar = () => {
    events.abort()
    for (const observer of observers) observer.disconnect()
  }
}
document.addEventListener("nav", setupSidebarLists)
document.addEventListener("render", setupSidebarLists)
