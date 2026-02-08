// math-render.js — KaTeX wrapper + custom notation

const INLINE_REGEX = /\$([^\$]+?)\$/g
const DISPLAY_REGEX = /\$\$([^$]+?)\$\$/g

export function inlineMath(tex) {
  try {
    return katex.renderToString(tex, { throwOnError: false, displayMode: false })
  } catch {
    return `<span class="math-error">${tex}</span>`
  }
}

export function displayMath(tex) {
  try {
    return katex.renderToString(tex, { throwOnError: false, displayMode: true })
  } catch {
    return `<div class="math-error">${tex}</div>`
  }
}

export function renderMath(element) {
  if (!element) return
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null)
  const textNodes = []
  while (walker.nextNode()) textNodes.push(walker.currentNode)

  for (const node of textNodes) {
    const text = node.textContent
    if (!text.includes('$')) continue

    const span = document.createElement('span')
    let html = text.replace(DISPLAY_REGEX, (_, tex) => displayMath(tex.trim()))
    html = html.replace(INLINE_REGEX, (_, tex) => inlineMath(tex.trim()))

    if (html !== text) {
      span.innerHTML = html
      node.parentNode.replaceChild(span, node)
    }
  }
}

export function renderAllMath(container) {
  renderMath(container)
}
