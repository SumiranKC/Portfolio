import { Fragment } from 'react'

/** How styled heading segments in portfolio.json are rendered (CSS targets these tags). */
const segmentTags = { highlight: 'span', emphasis: 'em' }

/** Splits "Let’s make it real." into ["Let’s make it ", "real."]. */
const splitLastWord = (text) => {
  const cut = text.trimEnd().lastIndexOf(' ') + 1
  return [text.slice(0, cut), text.slice(cut)]
}

/**
 * Renders a heading from portfolio.json. `lines` is an array of lines (joined with <br />);
 * each line is a string, a segment, or an array of strings/segments, where a segment is
 * `{ "text": "...", "style": "highlight" | "emphasis" }`.
 *
 * `after` (optional) is placed right after the last word and never wraps onto a line of its
 * own, e.g. the arrow on headings that link to a page.
 */
export default function RichText({ lines, after = null }) {
  return lines.map((line, lineIndex) => {
    const segments = [].concat(line)
    const isLastLine = lineIndex === lines.length - 1
    return (
      <Fragment key={lineIndex}>
        {lineIndex > 0 && <br />}
        {segments.map((segment, segmentIndex) => {
          const text = typeof segment === 'string' ? segment : segment.text
          const Tag = (typeof segment === 'string' ? null : segmentTags[segment.style]) ?? Fragment
          // Ordinary segment: just render it (styled if needed).
          if (!after || !isLastLine || segmentIndex !== segments.length - 1) return <Tag key={segmentIndex}>{text}</Tag>
          // Very last segment: keep its last word and `after` together on one line.
          const [head, lastWord] = splitLastWord(text)
          return (
            <Fragment key={segmentIndex}>
              {head && <Tag>{head}</Tag>}
              <span className="nowrap"><Tag>{lastWord}</Tag>{after}</span>
            </Fragment>
          )
        })}
      </Fragment>
    )
  })
}
