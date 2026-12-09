import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { contactFormPath } from '../utils/contactPaths'
import BlueprintSheet from '../components/blueprint/BlueprintSheet'
import { BLUEPRINTS, matchBlueprint } from '../data/blueprints'
import logoUrl from '../assets/logo/logo-new.png.png'
import './homeV4.css'

export default function HomeV4Page() {
  const [id, setId] = useState(BLUEPRINTS[0].id)
  const [query, setQuery] = useState('')
  const [note, setNote] = useState('')
  const [activeId, setActiveId] = useState<string | null>(null)
  const bp = BLUEPRINTS.find((b) => b.id === id) ?? BLUEPRINTS[0]

  const choose = (next: string) => {
    setActiveId(null)
    setNote('')
    setId(next)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const text = query.trim()
    if (!text) return
    const m = matchBlueprint(text)
    setActiveId(null)
    setId(m.id)
    setNote(
      m.exact
        ? ''
        : 'No exact match yet, so this is the closest example. Tell us your real problem and we will draw it for you.',
    )
  }

  return (
    <div className="hv4">
      <header className="hv4-top">
        <Link to="/" aria-label="Zeldapro home">
          <img className="hv4-logo" src={logoUrl} alt="Zeldapro" />
        </Link>
        <Link className="hv4-top-link" to={contactFormPath()}>
          Contact
        </Link>
      </header>

      <main className="hv4-hero">
        <section className="hv4-copy">
          <p className="hv4-eyebrow">
            <span className="hv4-rule" />
            SHEET A-01 · SYSTEM BLUEPRINT
          </p>
          <h1 className="hv4-h1">Intelligence takes shape.</h1>
          <p className="hv4-h2">We engineer what comes next.</p>
          <p className="hv4-lead">
            Zeldapro brings AI, engineering, data and emerging technologies together to create meaningful business
            solutions.
          </p>

          <form className="hv4-ask" onSubmit={submit}>
            <label className="hv4-ask-label" htmlFor="hv4-q">
              Describe a problem. We&rsquo;ll draw the system.
            </label>
            <div className="hv4-ask-row">
              <input
                id="hv4-q"
                className="hv4-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. reduce hospital admin work"
                autoComplete="off"
              />
              <button className="hv4-draw" type="submit">
                Draw
              </button>
            </div>
            <div className="hv4-chips" role="group" aria-label="Example problems">
              {BLUEPRINTS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={`hv4-chip${b.id === id ? ' is-on' : ''}`}
                  aria-pressed={b.id === id}
                  onClick={() => choose(b.id)}
                >
                  {b.chip}
                </button>
              ))}
            </div>
            <p className="hv4-note" aria-live="polite">
              {note || 'Example blueprints are illustrative templates, not client projects.'}
            </p>
          </form>
        </section>

        <section className="hv4-sheet" aria-label="System blueprint">
          <BlueprintSheet blueprint={bp} activeId={activeId} onActive={setActiveId} />
        </section>
      </main>
    </div>
  )
}
