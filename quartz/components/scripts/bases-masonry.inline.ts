// Quartz bundles inline scripts as text for the server-side import.
export default ""

function layoutCards(grid: HTMLElement, cards: HTMLElement[]) {
  const width = grid.clientWidth
  if (width === 0) return

  const style = getComputedStyle(grid)
  const cardWidth = parseFloat(style.getPropertyValue("--bases-card-width"))
  const gap = parseFloat(style.columnGap)
  const columns = Math.max(1, Math.floor((width + gap) / (cardWidth + gap)))
  grid.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`
  grid.classList.add("bases-masonry")

  for (const [index, card] of cards.entries()) {
    card.style.gridColumn = String((index % columns) + 1)
  }

  const heights = cards.map((card) => Math.ceil(card.getBoundingClientRect().height))
  const nextRow = Array<number>(columns).fill(1)
  for (const [index, card] of cards.entries()) {
    const column = index % columns
    card.style.gridRow = `${nextRow[column]} / span ${Math.max(1, heights[index])}`
    nextRow[column] += heights[index] + Math.ceil(gap)
  }
}

let cleanup = () => {}

function setupMasonry() {
  cleanup()
  const cleanups: (() => void)[] = []

  for (const grid of document.querySelectorAll<HTMLElement>(".bases-page .bases-cards")) {
    const cards = Array.from(grid.querySelectorAll<HTMLElement>(":scope > .bases-card"))
    if (cards.length === 0) continue

    let frame = 0
    const observer = new ResizeObserver(() => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        layoutCards(grid, cards)
      })
    })
    observer.observe(grid)
    for (const card of cards) observer.observe(card)
    cleanups.push(() => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    })
  }

  cleanup = () => {
    for (const stop of cleanups) stop()
  }
}

document.addEventListener("nav", setupMasonry)
setupMasonry()
