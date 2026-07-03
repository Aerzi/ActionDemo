/** Escape text for safe HTML injection in highlight layer. */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

const FENCE_RE = /^(`{3,}|~{3,})(.*)$/

/**
 * Highlight common Agent markdown while preserving raw source text.
 * Same font size throughout — color/weight/style only, no rendering transforms.
 */
export function highlightMarkdownOutline(text: string): string {
  if (!text) return ''

  const lines = text.split('\n')
  let inFence = false

  return lines
    .map((line) => {
      const fence = line.match(FENCE_RE)
      if (fence) {
        inFence = !inFence
        return highlightFenceLine(escapeHtml(line), fence[1], fence[2])
      }

      if (inFence) {
        return `<span class="kd-md-code-block">${escapeHtml(line)}</span>`
      }

      return highlightBlockLine(line)
    })
    .join('\n')
}

function highlightFenceLine(
  escaped: string,
  opener: string,
  info: string,
): string {
  if (info) {
    const lang = escapeHtml(info.trim())
    return `<span class="kd-md-fence">${escapeHtml(opener)}<span class="kd-md-fence-lang">${lang}</span></span>`
  }
  return `<span class="kd-md-fence">${escaped}</span>`
}

function highlightBlockLine(line: string): string {
  const escaped = escapeHtml(line)

  if (/^(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
    return `<span class="kd-md-hr">${escaped}</span>`
  }

  const blockquote = line.match(/^(\s*)(>)(\s?)(.*)$/)
  if (blockquote) {
    const [, indent, mark, space, content] = blockquote
    const inner = content ? highlightInline(escapeHtml(content)) : ''
    return `${escapeHtml(indent)}<span class="kd-md-blockquote"><span class="kd-md-syntax">${escapeHtml(mark + space)}</span>${inner}</span>`
  }

  const task = line.match(/^(\s*)([-*+])(\s+)\[([ xX])\](\s+)(.*)$/)
  if (task) {
    const [, indent, bullet, gap1, check, gap2, content] = task
    const inner = content ? highlightInline(escapeHtml(content)) : ''
    return `${escapeHtml(indent)}<span class="kd-md-list"><span class="kd-md-syntax">${escapeHtml(bullet + gap1 + '[' + check + ']' + gap2)}</span>${inner}</span>`
  }

  const ordered = line.match(/^(\s*)(\d+\.)(\s+)(.*)$/)
  if (ordered) {
    const [, indent, marker, space, content] = ordered
    const inner = content ? highlightInline(escapeHtml(content)) : ''
    return `${escapeHtml(indent)}<span class="kd-md-list"><span class="kd-md-syntax">${escapeHtml(marker + space)}</span>${inner}</span>`
  }

  const unordered = line.match(/^(\s*)([-*+])(\s+)(.*)$/)
  if (unordered) {
    const [, indent, marker, space, content] = unordered
    const inner = content ? highlightInline(escapeHtml(content)) : ''
    return `${escapeHtml(indent)}<span class="kd-md-list"><span class="kd-md-syntax">${escapeHtml(marker + space)}</span>${inner}</span>`
  }

  const heading = line.match(/^(#{1,6})(\s*)(.*)$/)
  if (heading) {
    const [, marks, space, content] = heading
    const inner = content ? highlightInline(escapeHtml(content)) : ''
    return `<span class="kd-md-heading"><span class="kd-md-syntax">${escapeHtml(marks + space)}</span>${inner}</span>`
  }

  return highlightInline(escaped)
}

/** Inline highlights with placeholder tokens to avoid double-processing. */
function highlightInline(line: string): string {
  const tokens: string[] = []

  function stash(html: string): string {
    const id = tokens.length
    tokens.push(html)
    return `\x00T${id}\x00`
  }

  let s = line

  // Inline code (protect first)
  s = s.replace(/(`+)([^`\n]*?)\1/g, (_m, ticks: string, content: string) =>
    stash(`<span class="kd-md-code">${ticks}${content}${ticks}</span>`),
  )

  // Links [label](url)
  s = s.replace(
    /\[([^\]\n]*)\]\(([^\)\n]*)\)/g,
    (_m, label: string, url: string) =>
      stash(
        `<span class="kd-md-link">[${label}](${url})</span>`,
      ),
  )

  // Bold + italic
  s = s.replace(
    /\*\*\*(.+?)\*\*\*/g,
    (_m, inner: string) =>
      stash(`<span class="kd-md-bold-italic">***${inner}***</span>`),
  )

  // Bold
  s = s.replace(
    /\*\*(.+?)\*\*/g,
    (_m, inner: string) =>
      stash(`<span class="kd-md-bold">**${inner}**</span>`),
  )

  // Strikethrough
  s = s.replace(
    /~~(.+?)~~/g,
    (_m, inner: string) =>
      stash(`<span class="kd-md-strike">~~${inner}~~</span>`),
  )

  // Italic with *
  s = s.replace(
    /(?<![*\\])\*(?!\*)([^*\n]+?)(?<!\*)\*(?!\*)/g,
    (_m, inner: string) =>
      stash(`<span class="kd-md-italic">*${inner}*</span>`),
  )

  // Italic with _
  s = s.replace(
    /(?<!\\)_([^_\n]+?)_(?!_)/g,
    (_m, inner: string) =>
      stash(`<span class="kd-md-italic">_${inner}_</span>`),
  )

  // Restore tokens
  s = s.replace(/\x00T(\d+)\x00/g, (_m, id: string) => tokens[Number(id)] ?? '')

  return s
}
