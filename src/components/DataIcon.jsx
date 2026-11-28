import { createElement } from 'react'
import { getIcon } from '../data/icons.js'

/** Renders the lucide icon named in portfolio.json (e.g. "BrainCircuit"), passing other props through. */
export default function DataIcon({ name, ...props }) {
  return createElement(getIcon(name), props)
}
