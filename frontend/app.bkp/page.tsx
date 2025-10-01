'use client'

import React, { useEffect, useRef, useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'

export default function VaarthaluPage() {
  // layout tuning
  const HERO_HEIGHT_PX = 260
  const HEADER_NAV_HEIGHT_PX = 110
  const AUTOPLAY_MS = 6000

  // set number of items for the main feed; Taaza will match this count
  const MAIN_FEED_COUNT = 20

  const [language, setLanguage] = useState<'telugu' | 'english'>('telugu')
  const labels = {
    telugu: { home: 'హోమ్', politics: 'పాలిటిక్స్', business: 'బిజినెస్', tech: 'టెక్', sports: 'స్పోర్ట్స్', entertainment: 'ఎంటర్‌టైన్‌మెంట్' },
    english: { home: 'Home', politics: 'Politics', business: 'Business', tech: 'Tech', sports: 'Sports', entertainment: 'Entertainment' },
  }

  // Tagline text (Telugu) — rendered above the main title
  const TAGLINE = 'తెలుగు వార్తల కేంద్రం'

  // ----- Hero / marquee (simple slider) -----
  const slides = [
    { id: 1, title: 'హెడ్‌లైన్: విడుదల ముఖ్య కథ', image: '/images/placeholder-16-9.png' },
    { id: 2, title: 'Tollywood grosses 100Cr', image: '/images/placeholder-16-9.png' },
    { id: 3, title: 'AI in 2025: పెద్ద అప్డేట్', image: '/images/placeholder-16-9.png' },
  ]
  const [index, setIndex] = useState(0)
  const count = slides.length
  const autoplayRef = useRef<number | null>(null)
  const isPaused = useRef(false)
  useEffect(() => {
    function start() {
      stop()
      // @ts-ignore
      autoplayRef.current = window.setInterval(() => {
        if (!isPaused.current) setIndex((i) => (i + 1) % count)
      }, AUTOPLAY_MS) as unknown as number
    }
    function stop() { if (autoplayRef.current != null) { clearInterval(autoplayRef.current); autoplayRef.current = null } }
    start()
    return () => stop()
  }, [count])
  function prev() { setIndex((i) => (i - 1 + count) % count) }
  function next() { setIndex((i) => (i + 1) % count) }

  // ----- Data: MAIN_FEED_COUNT controls both Mukhya Vaarthalu and Taaza counts -----
  const mukhyaVaarthalu = Array.from({ length: MAIN_FEED_COUNT }).map((_, i) => ({
    id: i + 1,
    title: `ముఖ్య వార్తలు ${i + 1}`,
    summary: 'Short snippet of article',
    image: '/images/placeholder-16-9.png',
  }))

  // Taaza mirrors mukhya count
  const taaza = mukhyaVaarthalu.map((m) => ({
    id: m.id,
    title: `తాజా వార్త ${m.id}`,
    time: `${8 + Math.floor((m.id - 1) / 2)}:${(m.id % 2) === 0 ? '30' : '00'}`,
  }))

  const videoNews = Array.from({ length: 10 }).map((_, i) => ({ id: i + 1, title: `వీడియో వార్త ${i + 1}` }))
  const xNews = Array.from({ length: 6 }).map((_, i) => ({ id: i + 1, title: `X-News ${i + 1}` }))
  const international = Array.from({ length: 6 }).map((_, i) => ({ id: i + 1, title: `International ${i + 1}` }))
  const national = Array.from({ length: 6 }).map((_, i) => ({ id: i + 1, title: `National ${i + 1}` }))
  const mostRead = Array.from({ length: 8 }).map((_, i) => ({ id: i + 1, title: `Most Read ${i + 1}` }))

  const rightTopAdHeight = `${HERO_HEIGHT_PX}px`
  const taazaMaxHeight = `calc(100vh - ${HEADER_NAV_HEIGHT_PX + HERO_HEIGHT_PX + 24}px)`

  // Inline style using the Google Telugu font.
  const teluguFontStyle = { fontFamily: "'Noto Sans Telugu', system-ui, -apple-system, sans-serif" } as React.CSSProperties

  return (
    <>
      <Head>
        {/* Noto Sans Telugu from Google Fonts */}
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Telugu&display=swap" rel="stylesheet" />
      </Head>

      <div className="min-h-screen font-sans text-gray-800 bg-white">
        {/* LEFT fixed skyscraper */}
        <aside className="hidden xl:flex fixed left-0 top-0 bottom-0 w-48 bg-white border-r p-4 z-50">
          <div className="text-xs text-gray-500">Ad Inventory</div>
          <div className="flex-1 flex flex-col gap-4 items-center mt-4">
            <div className="w-full bg-gray-50 border rounded p-3 text-center text-gray-400">160×600</div>
          </div>
        </aside>

        {/* RIGHT fixed skyscraper */}
        <aside className="hidden xl:flex fixed right-0 top-0 bottom-0 w-48 bg-white border-l p-4 z-50">
          <div className="text-xs text-gray-500">Sponsored</div>
          <div className="flex-1 flex flex-col gap-4 items-center mt-4">
            <div className="w-full bg-gray-50 border rounded p-3 text-center text-gray-400">160×600</div>
          </div>
        </aside>

        {/* Center content */}
        <div className="relative xl:pl-[13rem] xl:pr-[13rem]">
          {/* header */}
          <header className="border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
              {/* Left: TAGLINE above TITLE */}
              <div className="flex flex-col items-start gap-1">
                <div className="text-sm font-extrabold text-blue-900 opacity-90" style={teluguFontStyle} aria-hidden>
                  {TAGLINE}
                </div>
                <div className="flex items-end">
                  <h1 className="text-2xl md:text-6xl font-extrabold text-blue-900" style={{ letterSpacing: '-0.5px' }}>
                    {/* Title uses larger weight; keep in default font for logo feel */}
                    వార్తలు
                    <span className="text-lg font-extrabold text-blue-900 ml-1 mb-1">.నెట్</span>
                  </h1>
                </div>
              </div>

              {/* center: top banner ad */}
              <div className="flex-1 flex items-center justify-center px-4">
                <div className="w-full max-w-[900px]">
                  <div className="w-full h-14 bg-gray-50 border-dashed border rounded flex items-center justify-center text-gray-500">Top banner ad</div>
                </div>
              </div>

              {/* right: language & search */}
              <div className="flex items-center gap-3">
                <select className="border px-2 py-1 rounded" value={language} onChange={(e) => setLanguage(e.target.value as any)}>
                  <option value="telugu">తెలుగు</option>
                  <option value="english">English</option>
                </select>
                <button className="p-2 rounded bg-gray-100">🔍</button>
              </div>
            </div>
          </header>

          {/* nav */}
          <nav className="bg-blue-800">
            <div className="max-w-7xl mx-auto px-4">
              <ul className="flex gap-3 text-white text-sm py-2">
                <li>{labels[language].home}</li>
                <li>{labels[language].politics}</li>
                <li>{labels[language].business}</li>
                <li>{labels[language].tech}</li>
                <li>{labels[language].sports}</li>
                <li>{labels[language].entertainment}</li>
              </ul>
            </div>
          </nav>

          {/* TOP: marquee + tall ad */}
          <section className="max-w-7xl mx-auto px-4 mt-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-8">
                <div className="relative rounded overflow-hidden border" style={{ height: HERO_HEIGHT_PX }}>
                  <img src={slides[index].image} alt={slides[index].title} className="w-full h-full object-cover" />
                  <div className="absolute left-6 bottom-6 text-white">
                    <h2 className="text-xl md:text-2xl font-bold">{slides[index].title}</h2>
                  </div>
                  <button onClick={() => { prev(); isPaused.current = true }} className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded">‹</button>
                  <button onClick={() => { next(); isPaused.current = true }} className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded">›</button>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-4">
                <div className="bg-gray-50 border rounded flex items-center justify-center" style={{ height: rightTopAdHeight }}>
                  <div className="text-sm text-gray-500">Tall Ad</div>
                </div>
              </div>
            </div>
          </section>

          {/* ROW: Mukhya Vaarthalu (Main Feed) + Taaza (equal count, no scroll) */}
          <section className="max-w-7xl mx-auto px-4 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Mukhya Vaarthalu (left) */}
              <div className="lg:col-span-8 space-y-4">
                <h3 className="text-lg font-semibold text-blue-900" style={teluguFontStyle}>ముఖ్య వార్తలు</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mukhyaVaarthalu.map((m) => (
                    <article key={m.id} className="bg-white border rounded overflow-hidden shadow-sm flex">
                      <img className="w-44 h-28 object-cover" src={m.image} alt={m.title} />
                      <div className="p-3">
                        <h4 className="font-semibold text-sm" style={teluguFontStyle}>{m.title}</h4>
                        <p className="text-xs text-gray-500">{m.summary}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Taaza (right) */}
              <aside className="lg:col-span-4 flex flex-col gap-4">
                <div className="bg-white border-2 border-blue-300 rounded-2xl overflow-visible">
                  <div className="px-4 py-3 border-b">
                    <h3 className="text-blue-900 font-bold">తాజా వార్తలు</h3>
                  </div>

                  <ul className="px-2 py-2 divide-y divide-gray-100">
                    {taaza.map((t) => (
                      <li key={t.id} className="py-2 flex items-center justify-between text-sm">
                        <Link href={`/article/${t.id}`} className="truncate">{t.title}</Link>
                        <span className="text-xs text-blue-600 ml-2">{t.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </section>

          {/* rest of sections unchanged... */}
          {/* Video News + Most Read */}
          <section className="max-w-7xl mx-auto px-4 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-8">
                <h3 className="text-lg font-semibold">Video News</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {videoNews.map((v) => (
                    <div key={v.id} className="bg-white border rounded p-3">
                      <div className="w-full h-36 bg-gray-200 rounded mb-2" />
                      <div className="text-sm font-medium">{v.title}</div>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="bg-white border rounded p-4">
                  <h4 className="font-semibold mb-2">Most Read</h4>
                  <ul className="space-y-2 text-sm">
                    {mostRead.map((m) => <li key={m.id}><Link href={`/article/most-${m.id}`}>{m.title}</Link></li>)}
                  </ul>
                </div>
              </aside>
            </div>
          </section>

          {/* X-News + Newsletter */}
          <section className="max-w-7xl mx-auto px-4 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-8">
                <h3 className="text-lg font-semibold">X News</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {xNews.map((x) => (
                    <div key={x.id} className="bg-white border rounded p-3">
                      <div className="text-sm font-medium">{x.title}</div>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="bg-white border rounded p-4">
                  <h4 className="font-semibold mb-2">Newsletter</h4>
                  <p className="text-sm text-gray-600 mb-3">Subscribe for daily updates</p>
                  <input className="w-full border px-3 py-2 rounded mb-2 text-sm" placeholder="Email address" />
                  <button className="w-full bg-blue-800 text-white px-3 py-2 rounded text-sm">Subscribe</button>
                </div>
              </aside>
            </div>
          </section>

          {/* International */}
          <section className="max-w-7xl mx-auto px-4 mt-6">
            <h3 className="text-lg font-semibold mb-3">International</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {international.map((it) => (
                <article key={it.id} className="bg-white border rounded p-3">
                  <div className="text-sm font-medium">{it.title}</div>
                </article>
              ))}
            </div>
          </section>

          {/* National */}
          <section className="max-w-7xl mx-auto px-4 mt-6 mb-20">
            <h3 className="text-lg font-semibold mb-3">National</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {national.map((n) => (
                <article key={n.id} className="bg-white border rounded p-3">
                  <div className="text-sm font-medium">{n.title}</div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
