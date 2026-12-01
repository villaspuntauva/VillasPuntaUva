import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import { LuSearch, LuX, LuChevronDown, LuArrowRight } from 'react-icons/lu'
import { useLanguage } from '../../i18n/LanguageContext'
import { useDialogFocus } from '../../hooks/useDialogFocus'
import { faqSections, normalizeSearch } from '../../data/faq'
import { getBeachAccess, getLocalizedSuites } from '../../data/suites'
import { puertoViejoContent } from '../../data/puertoViejo'
import { parseQuery } from './parseQuery'
import styles from './SiteSearch.module.css'

const MAX_RESULTS = { faq: 8, villa: 4, page: 6 }

const text = {
  en: {
    open: 'Search the site',
    label: 'Search Villas Punta Uva',
    placeholder: 'Search villas, FAQs, things to do…',
    close: 'Close search',
    closeShort: 'Close',
    clear: 'Clear search',
    try: 'Popular searches',
    suggestions: ['Airport', 'Rental car', 'Pets', 'Cancellation', 'Pool', 'Beach', 'Retreats'],
    faq: 'Questions',
    villas: 'Villas',
    pages: 'Pages',
    seeAllFaq: 'See matching questions on the FAQ page',
    viewVilla: 'View villa',
    none: 'No results found.',
    noneHelp: 'Ask us directly and we’ll be happy to help:',
    sleeps: (n) => `Sleeps ${n}`,
    bedrooms: (n) => `${n} ${n === 1 ? 'bedroom' : 'bedrooms'}`,
    villasFor: ({ guests, bedrooms }) =>
      [guests && `Villas for ${guests} ${guests === 1 ? 'guest' : 'guests'}`, bedrooms && `${guests ? 'with ' : 'Villas with '}${bedrooms}+ ${bedrooms === 1 ? 'bedroom' : 'bedrooms'}`].filter(Boolean).join(' '),
    extraGuests: (max) => `up to ${max} with extra guests`,
    checkDates: (n) => (n ? `Check dates and prices for ${n} ${n === 1 ? 'guest' : 'guests'}` : 'Check dates and prices'),
    noneFit: (n) => `No single villa fits ${n} guests, but you can book several villas together.`,
    noneFitLink: 'See group stays and retreats',
  },
  es: {
    open: 'Buscar en el sitio',
    label: 'Buscar en Villas Punta Uva',
    placeholder: 'Buscar villas, preguntas, actividades…',
    close: 'Cerrar búsqueda',
    closeShort: 'Cerrar',
    clear: 'Borrar búsqueda',
    try: 'Búsquedas populares',
    suggestions: ['Aeropuerto', 'Carro de alquiler', 'Mascotas', 'Cancelación', 'Piscina', 'Playa', 'Retiros'],
    faq: 'Preguntas',
    villas: 'Villas',
    pages: 'Páginas',
    seeAllFaq: 'Ver las preguntas en la página de preguntas frecuentes',
    viewVilla: 'Ver villa',
    none: 'No se encontraron resultados.',
    noneHelp: 'Escríbanos directamente y con gusto le ayudamos:',
    sleeps: (n) => `${n} huéspedes`,
    bedrooms: (n) => `${n} ${n === 1 ? 'habitación' : 'habitaciones'}`,
    villasFor: ({ guests, bedrooms }) =>
      [guests && `Villas para ${guests} ${guests === 1 ? 'huésped' : 'huéspedes'}`, bedrooms && `${guests ? 'con ' : 'Villas con '}${bedrooms}+ ${bedrooms === 1 ? 'habitación' : 'habitaciones'}`].filter(Boolean).join(' '),
    extraGuests: (max) => `hasta ${max} con huéspedes adicionales`,
    checkDates: (n) => (n ? `Ver fechas y precios para ${n} ${n === 1 ? 'huésped' : 'huéspedes'}` : 'Ver fechas y precios'),
    noneFit: (n) => `Ninguna villa sola tiene capacidad para ${n} huéspedes, pero puede reservar varias villas juntas.`,
    noneFitLink: 'Ver estadías en grupo y retiros',
  },
}

// Extra words people might type that don't appear in a page's title.
const pageKeywords = {
  en: {
    '/suites': 'villas rates prices availability book homes rentals',
    '/location': 'map directions address parking where airport drive',
    '/retreats': 'yoga wellness group retreat venue events capacity 30 40 people',
    '/explore': 'tours activities things to do diving snorkeling surf chocolate horseback canopy zipline nightlife',
    '/puerto-viejo-costa-rica': 'guide town culture food restaurants beaches wildlife',
    '/about': 'family owners story',
    '/contact': 'whatsapp phone email message book',
    '/faq': 'questions help faq',
  },
  es: {
    '/suites': 'villas tarifas precios disponibilidad reservar casas alquiler',
    '/location': 'mapa direcciones dirección estacionamiento dónde aeropuerto manejar',
    '/retreats': 'yoga bienestar grupo retiro sede eventos capacidad 30 40 personas',
    '/explore': 'tours actividades qué hacer buceo snorkel surf chocolate caballo canopy nocturna',
    '/puerto-viejo-costa-rica': 'guía pueblo cultura comida restaurantes playas fauna',
    '/about': 'familia dueños historia',
    '/contact': 'whatsapp teléfono correo mensaje reservar',
    '/faq': 'preguntas ayuda',
  },
}

function buildIndex(language, t, localizePath) {
  const keywords = pageKeywords[language] ?? pageKeywords.en
  const page = (path, title, extra = '', hash = '') => ({
    type: 'page',
    key: `page-${path}${hash}`,
    title,
    to: `${localizePath(path)}${hash ? `#${hash}` : ''}`,
    haystack: normalizeSearch(`${title} ${extra} ${hash ? '' : keywords[path] ?? ''}`),
  })

  const pages = [
    page('/suites', t('nav.suites')),
    page('/location', t('nav.location')),
    page('/location', t('nav.locationBeach'), '', 'beach'),
    page('/location', t('nav.locationGettingAround'), keywords['/location'], 'getting-around'),
    page('/location', t('nav.locationSister'), 'cacha carey arrecife', 'sister'),
    page('/location', t('nav.locationCompare'), '', 'compare'),
    page('/retreats', t('nav.retreats')),
    page('/explore', t('nav.explore')),
    ...[
      ['outdoor-adventures', 'nav.exploreOutdoorAdventures'],
      ['diving', 'nav.exploreDiving'],
      ['canopy-tour', 'nav.exploreCanopyTour'],
      ['surf-lessons', 'nav.exploreSurfLessons'],
      ['chocolate-tours', 'nav.exploreChocolateTours'],
      ['horseback-riding', 'nav.exploreHorsebackRiding'],
      ['nature', 'nav.exploreNature'],
      ['activities', 'nav.exploreActivities'],
      ['night-life', 'nav.exploreNightLife'],
    ].map(([hash, key]) => page('/explore', t(key), t('nav.explore'), hash)),
    page('/puerto-viejo-costa-rica', t('nav.puertoViejo')),
    ...(puertoViejoContent[language]?.chapters ?? []).map((chapter) =>
      page('/puerto-viejo-costa-rica', chapter.label, t('nav.puertoViejo'), chapter.id),
    ),
    page('/about', t('nav.about')),
    page('/contact', t('nav.contact')),
    page('/faq', t('nav.faqs')),
  ]

  const villas = getLocalizedSuites(language).map((suite) => ({
    type: 'villa',
    key: `villa-${suite.slug}`,
    title: suite.name,
    suite,
    to: localizePath(`/suites/${suite.slug}`),
    haystack: normalizeSearch(
      [suite.name, suite.shortDescription, ...(suite.amenitiesPreview ?? []), getBeachAccess(suite, language).label, suite.petFriendly ? 'pets mascotas' : ''].join(' '),
    ),
  }))

  const faqs = (faqSections[language] ?? faqSections.en).flatMap((section) =>
    section.items.map((item) => ({
      type: 'faq',
      key: `faq-${item.question}`,
      title: item.question,
      answer: item.answer,
      section: section.title,
      titleHaystack: normalizeSearch(item.question),
      haystack: normalizeSearch(`${section.title} ${item.question} ${item.answer}`),
    })),
  )

  return { faqs, villas, pages }
}

// Every word typed must appear; matches in the title rank first.
function search(entries, words, limit) {
  if (words.length === 0) return []
  return entries
    .filter((entry) => words.every((word) => entry.haystack.includes(word)))
    .map((entry) => {
      const title = entry.titleHaystack ?? normalizeSearch(entry.title)
      return { entry, score: words.filter((word) => title.includes(word)).length }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => entry)
}

// "House for 4 people" lists every villa that fits, smallest first. Uses the
// same rule as the /suites guest filter: base capacity plus extra guests.
function capacityMatches(villas, { guests, bedrooms, words }) {
  return villas
    .filter(({ suite }) => !guests || (suite.maxGuests ?? suite.sleeps) >= guests)
    .filter(({ suite }) => !bedrooms || suite.bedrooms >= bedrooms)
    .filter((entry) => words.every((word) => entry.haystack.includes(word)))
    .sort((a, b) => a.suite.sleeps - b.suite.sleeps || a.suite.bedrooms - b.suite.bedrooms)
}

export default function SiteSearch({ className = '' }) {
  const { language, t, localizePath } = useLanguage()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [openFaq, setOpenFaq] = useState(null)
  const inputRef = useRef(null)
  const dialogRef = useDialogFocus(open, () => setOpen(false))
  const c = text[language] ?? text.en

  const index = useMemo(() => buildIndex(language, t, localizePath), [language, t, localizePath])
  const parsed = parseQuery(normalizeSearch(query))
  const { words } = parsed
  const capacity = parsed.guests != null || parsed.bedrooms != null ? { guests: parsed.guests, bedrooms: parsed.bedrooms } : null
  const hasQuery = query.trim().length > 0
  const wordsKey = `${words.join(' ')}|${parsed.guests}|${parsed.bedrooms}`
  const results = useMemo(
    () => ({
      faq: search(index.faqs, words, MAX_RESULTS.faq),
      villa: capacity ? capacityMatches(index.villas, parsed) : search(index.villas, words, MAX_RESULTS.villa),
      page: search(index.pages, words, MAX_RESULTS.page),
    }),
    // words is derived from wordsKey
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [index, wordsKey],
  )
  const total = results.faq.length + results.villa.length + results.page.length

  // Close when navigating to a result.
  useEffect(() => {
    setOpen(false)
  }, [location])

  useEffect(() => {
    if (!open) return undefined
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    setOpenFaq(null)
  }, [wordsKey])

  const dialog = open && (
    <div className={styles.backdrop} onClick={() => setOpen(false)}>
      <div
        ref={dialogRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label={c.label}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.searchRow}>
          <LuSearch size={20} className={styles.searchIcon} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            className={styles.input}
            placeholder={c.placeholder}
            aria-label={c.label}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
          {query && (
            <button type="button" className={styles.iconBtn} onClick={() => { setQuery(''); inputRef.current?.focus() }} aria-label={c.clear}>
              <LuX size={18} />
            </button>
          )}
          <button type="button" className={styles.closeBtn} onClick={() => setOpen(false)} aria-label={c.close}>
            <span className={styles.closeDesktop}>Esc</span>
            <span className={styles.closeMobile}>{c.closeShort}</span>
          </button>
        </div>

        <div className={styles.results}>
          {!hasQuery && (
            <div className={styles.suggestions}>
              <p className={styles.groupTitle}>{c.try}</p>
              <div className={styles.chips}>
                {c.suggestions.map((suggestion) => (
                  <button key={suggestion} type="button" className={styles.chip} onClick={() => setQuery(suggestion)}>
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {capacity && results.villa.length === 0 && parsed.guests != null && (
            <div className={styles.none} role="status">
              <p>{c.noneFit(parsed.guests)}</p>
              <p><Link to={localizePath('/retreats')}>{c.noneFitLink}</Link></p>
            </div>
          )}

          {hasQuery && total === 0 && !(capacity && parsed.guests != null) && (
            <div className={styles.none} role="status">
              <p>{c.none}</p>
              <p>
                {c.noneHelp}{' '}
                <Link to={localizePath('/contact')}>{t('nav.contact')}</Link>
              </p>
            </div>
          )}

          {results.faq.length > 0 && (
            <section className={styles.group}>
              <p className={styles.groupTitle}>{c.faq}</p>
              {results.faq.map((item) => {
                const expanded = openFaq === item.key
                return (
                  <div key={item.key} className={styles.faqItem}>
                    <button
                      type="button"
                      className={styles.faqQuestion}
                      aria-expanded={expanded}
                      onClick={() => setOpenFaq(expanded ? null : item.key)}
                    >
                      <span>
                        {item.title}
                        <span className={styles.meta}>{item.section}</span>
                      </span>
                      <LuChevronDown size={18} className={expanded ? styles.chevronOpen : styles.chevron} />
                    </button>
                    {expanded && <p className={styles.faqAnswer}>{item.answer}</p>}
                  </div>
                )
              })}
              <Link to={`${localizePath('/faq')}?q=${encodeURIComponent(query.trim())}`} className={styles.moreLink}>
                {c.seeAllFaq} <LuArrowRight size={16} />
              </Link>
            </section>
          )}

          {results.villa.length > 0 && (
            <section className={`${styles.group} ${capacity ? styles.groupFirst : ''}`}>
              <p className={styles.groupTitle}>{capacity ? c.villasFor(capacity) : c.villas}</p>
              {results.villa.map((item) => (
                <Link key={item.key} to={item.to} className={styles.villaResult}>
                  <img src={item.suite.image} alt="" loading="lazy" />
                  <span>
                    <strong>{item.title}</strong>
                    <span className={styles.meta}>
                      {c.bedrooms(item.suite.bedrooms)} · {c.sleeps(item.suite.sleeps)}
                      {parsed.guests > item.suite.sleeps && ` (${c.extraGuests(item.suite.maxGuests ?? item.suite.sleeps)})`}
                      {' · '}{getBeachAccess(item.suite, language).label}
                    </span>
                  </span>
                  <LuArrowRight size={18} className={styles.arrow} aria-label={c.viewVilla} />
                </Link>
              ))}
              {capacity && (
                <Link
                  to={`${localizePath('/suites')}${parsed.guests ? `?guests=${parsed.guests}` : ''}`}
                  className={styles.moreLink}
                >
                  {c.checkDates(parsed.guests)} <LuArrowRight size={16} />
                </Link>
              )}
            </section>
          )}

          {results.page.length > 0 && (
            <section className={styles.group}>
              <p className={styles.groupTitle}>{c.pages}</p>
              {results.page.map((item) => (
                <Link key={item.key} to={item.to} className={styles.pageResult}>
                  {item.title}
                  <LuArrowRight size={16} className={styles.arrow} aria-hidden="true" />
                </Link>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <>
      <button
        type="button"
        className={`${styles.trigger} ${className}`}
        onClick={() => setOpen(true)}
        aria-label={c.open}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <LuSearch size={20} />
      </button>
      {dialog && createPortal(dialog, document.body)}
    </>
  )
}
