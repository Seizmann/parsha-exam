import { useEffect, useMemo, useState } from 'react'
import { marked } from 'marked'
import { TIERS, TOPICS, CONTENT } from './topics'

const TIER_STYLE = {
  rose: 'bg-rose-50 text-rose-700 ring-rose-200',
  orange: 'bg-orange-50 text-orange-700 ring-orange-200',
  amber: 'bg-amber-50 text-amber-700 ring-amber-200',
  emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  sky: 'bg-sky-50 text-sky-700 ring-sky-200',
  violet: 'bg-violet-50 text-violet-700 ring-violet-200',
}

function slugFromHash() {
  return decodeURIComponent(window.location.hash.slice(1)) || null
}

export default function App() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(slugFromHash)
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    const onHash = () => setActive(slugFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    setNavOpen(false)
    window.scrollTo(0, 0)
  }, [active])

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    const match = (t) =>
      !q || t.title.toLowerCase().includes(q) || (CONTENT[t.slug] || '').toLowerCase().includes(q)
    return TIERS.map((tier) => ({
      ...tier,
      topics: TOPICS.filter((t) => t.tier === tier.id && match(t)),
    })).filter((g) => g.topics.length > 0)
  }, [query])

  const topic = TOPICS.find((t) => t.slug === active)
  const body = topic ? CONTENT[topic.slug] : null

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header onMenu={() => setNavOpen((v) => !v)} navOpen={navOpen} />

      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-6 lg:px-8">
        <Sidebar
          groups={groups}
          query={query}
          setQuery={setQuery}
          active={active}
          open={navOpen}
          onClose={() => setNavOpen(false)}
        />

        <main className="min-w-0 flex-1 pb-24">
          {topic ? (
            <Article topic={topic} body={body} />
          ) : (
            <Home groups={groups} query={query} setQuery={setQuery} />
          )}
        </main>
      </div>

      <PrintFooter />
    </div>
  )
}

function Header({ onMenu, navOpen }) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:px-8">
        <button
          onClick={onMenu}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="মেনু"
        >
          {navOpen ? <IconClose /> : <IconMenu />}
        </button>

        <a href="#" className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-slate-900 text-sm font-bold text-white">
            ICT
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-slate-900">
              তথ্য ও যোগাযোগ প্রযুক্তি
            </span>
            <span className="block truncate text-xs text-slate-500">
              অনার্স ১ম বর্ষ · কোড ২১৯৯০১
            </span>
          </span>
        </a>

        <div className="ml-auto flex items-center gap-3">
          <span className="hidden text-xs text-slate-400 sm:block">
            by <span className="font-semibold text-slate-600">SpriteX AI</span> ·{' '}
            <span className="font-semibold text-slate-600">RexiO</span>
          </span>
          <button
            onClick={() => window.print()}
            className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-700"
          >
            PDF
          </button>
        </div>
      </div>
    </header>
  )
}

function Sidebar({ groups, query, setQuery, active, open, onClose }) {
  return (
    <>
      {open && (
        <div className="no-print fixed inset-0 z-30 bg-slate-900/40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-40 w-80 max-w-[85vw] overflow-y-auto border-r border-slate-200 bg-white px-4 py-5 transition-transform lg:sticky lg:top-[65px] lg:z-0 lg:block lg:h-[calc(100vh-89px)] lg:w-72 lg:shrink-0 lg:translate-x-0 lg:rounded-2xl lg:border lg:shadow-sm ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="টপিক খুঁজো..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
        />

        <nav className="mt-5 space-y-5">
          {groups.map((g) => (
            <div key={g.id}>
              <div className="mb-2 flex items-center gap-2">
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ring-1 ${TIER_STYLE[g.color]}`}
                >
                  {g.label}
                </span>
                <span className="truncate text-[11px] text-slate-400">{g.note}</span>
              </div>
              <ul className="space-y-0.5">
                {g.topics.map((t) => (
                  <li key={t.slug}>
                    <a
                      href={`#${t.slug}`}
                      className={`block rounded-lg px-3 py-2 text-sm transition ${
                        active === t.slug
                          ? 'bg-slate-900 font-medium text-white'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {t.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {groups.length === 0 && (
            <p className="px-1 text-sm text-slate-400">কিছু পাওয়া যায়নি।</p>
          )}
        </nav>
      </aside>
    </>
  )
}

function Home({ groups, query, setQuery }) {
  return (
    <div>
      <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-10">
        <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
          Honours 1st Year · Final Exam
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
          তথ্য ও যোগাযোগ প্রযুক্তি — সহজ ভাষায় গাইড
        </h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
          প্রতিটা টপিক একদম সহজ ভাষায় বোঝানো, বাস্তব উদাহরণ সহ। সাথে পরীক্ষায় হুবহু কীভাবে
          উত্তর লিখবে — সেটাও দেওয়া আছে।
        </p>

        <div className="mt-6 lg:hidden">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="টপিক খুঁজো..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:bg-white"
          />
        </div>
      </div>

      <div className="mt-8 space-y-8">
        {groups.map((g) => (
          <section key={g.id}>
            <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="text-lg font-bold text-slate-900">{g.label}</h2>
              <span className="text-sm text-slate-500">{g.note}</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {g.topics.map((t, i) => (
                <a
                  key={t.slug}
                  href={`#${t.slug}`}
                  className="group flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md hover:ring-slate-300"
                >
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-lg text-xs font-bold ring-1 ${TIER_STYLE[g.color]}`}
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">
                    {t.title}
                  </span>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

function Article({ topic, body }) {
  const idx = TOPICS.findIndex((t) => t.slug === topic.slug)
  const prev = TOPICS[idx - 1]
  const next = TOPICS[idx + 1]
  const tier = TIERS.find((t) => t.id === topic.tier)

  if (!body) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
        <p className="text-slate-500">এই টপিকের কনটেন্ট এখনো লেখা হয়নি।</p>
        <a href="#" className="mt-3 inline-block text-sm font-medium text-slate-900 underline">
          হোমে ফিরে যাও
        </a>
      </div>
    )
  }

  return (
    <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-10">
      <div className="no-print mb-5 flex items-center gap-2">
        <span
          className={`rounded-md px-2 py-0.5 text-[11px] font-bold ring-1 ${TIER_STYLE[tier.color]}`}
        >
          {tier.label}
        </span>
        <a href="#" className="text-xs text-slate-400 hover:text-slate-700">
          ← সব টপিক
        </a>
      </div>

      <div className="mb-5 hidden items-center justify-between border-b border-slate-300 pb-2 text-[10px] text-slate-500 print:flex">
        <span>তথ্য ও যোগাযোগ প্রযুক্তি · অনার্স ১ম বর্ষ · কোড ২১৯৯০১</span>
        <span className="font-semibold">SpriteX AI × RexiO</span>
      </div>

      <div
        className="prose prose-slate max-w-none prose-headings:font-bold prose-h1:text-2xl prose-h1:sm:text-3xl prose-h2:mt-10 prose-h2:text-xl prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-2 prose-h3:text-lg prose-p:leading-[1.9] prose-li:leading-[1.9] prose-strong:text-slate-900 prose-blockquote:border-l-4 prose-blockquote:border-amber-300 prose-blockquote:bg-amber-50/60 prose-blockquote:py-1 prose-blockquote:not-italic prose-table:text-sm prose-th:bg-slate-50 prose-code:rounded prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none"
        dangerouslySetInnerHTML={{ __html: marked.parse(body) }}
      />

      <nav className="no-print mt-12 flex gap-3 border-t border-slate-100 pt-6">
        {prev && (
          <a
            href={`#${prev.slug}`}
            className="min-w-0 flex-1 rounded-xl p-3 ring-1 ring-slate-200 hover:bg-slate-50"
          >
            <span className="block text-[11px] text-slate-400">← আগের</span>
            <span className="block truncate text-sm font-medium">{prev.title}</span>
          </a>
        )}
        {next && (
          <a
            href={`#${next.slug}`}
            className="min-w-0 flex-1 rounded-xl p-3 text-right ring-1 ring-slate-200 hover:bg-slate-50"
          >
            <span className="block text-[11px] text-slate-400">পরের →</span>
            <span className="block truncate text-sm font-medium">{next.title}</span>
          </a>
        )}
      </nav>
    </article>
  )
}

function PrintFooter() {
  return (
    <div className="fixed bottom-0 left-0 hidden w-full text-center text-[9px] tracking-wide text-slate-400 print:block">
      ICT Exam Guide — Honours 1st Year · Made by SpriteX AI × RexiO
    </div>
  )
}

function IconMenu() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
    </svg>
  )
}

function IconClose() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  )
}
