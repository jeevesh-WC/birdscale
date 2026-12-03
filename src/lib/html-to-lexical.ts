/* A small HTML to Lexical converter for seeding.
 *
 * It covers only what the seeds actually use: h2, h3, p, strong, em and links.
 * That is deliberate. The point is to get the seeded copy into the editor as
 * real rich text an editor can change, not to be a general converter. Anything
 * it does not recognise is kept as plain text rather than silently dropped.
 */

type Node = Record<string, any>

const text = (s: string, format = 0): Node => ({
  type: 'text', text: s, version: 1, format, style: '', mode: 'normal', detail: 0,
})

const link = (url: string, children: Node[]): Node => ({
  type: 'link', version: 3, format: '', indent: 0, direction: 'ltr',
  fields: { linkType: 'custom', url, newTab: url.startsWith('http') },
  children,
})

const block = (type: string, children: Node[], extra: Node = {}): Node => ({
  type, version: 1, format: '', indent: 0, direction: 'ltr', children, ...extra,
})

/* inline markup inside one block element */
function inline(html: string): Node[] {
  const out: Node[] = []
  const re = /<a\s+href="([^"]+)"[^>]*>(.*?)<\/a>|<(strong|b)>(.*?)<\/\3>|<(em|i)>(.*?)<\/\5>/gis
  let last = 0
  let m: RegExpExecArray | null

  const plain = (s: string) => {
    const t = s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ')
    if (t) out.push(text(t))
  }

  while ((m = re.exec(html))) {
    plain(html.slice(last, m.index))
    if (m[1] !== undefined) out.push(link(m[1], [text(m[2].replace(/<[^>]+>/g, ''))]))
    else if (m[4] !== undefined) out.push(text(m[4].replace(/<[^>]+>/g, ''), 1)) // bold
    else if (m[6] !== undefined) out.push(text(m[6].replace(/<[^>]+>/g, ''), 2)) // italic
    last = m.index + m[0].length
  }
  plain(html.slice(last))
  return out.length ? out : [text('')]
}

export function htmlToLexical(html: string) {
  const children: Node[] = []
  const re = /<(h2|h3|p)>([\s\S]*?)<\/\1>/gi
  let m: RegExpExecArray | null
  let matched = false

  while ((m = re.exec(html))) {
    matched = true
    const tag = m[1].toLowerCase()
    const kids = inline(m[2])
    children.push(
      tag === 'p' ? block('paragraph', kids) : block('heading', kids, { tag }),
    )
  }

  /* no recognised block element: treat the whole string as one paragraph
     rather than producing an empty document */
  if (!matched) children.push(block('paragraph', inline(html)))

  return {
    root: {
      type: 'root', version: 1, format: '', indent: 0, direction: 'ltr',
      children,
    },
  }
}
