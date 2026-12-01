import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LuChevronDown, LuSearch, LuX } from 'react-icons/lu'
import styles from './FAQPage.module.css'
import { useLanguage } from '../../i18n/LanguageContext'
import SEO from '../../components/SEO/SEO'
import { business } from '../../data/business'
import { faqSections, normalizeSearch as normalize } from '../../data/faq'

const seoText = {
  en: {
    title: 'Frequently Asked Questions | Villas Punta Uva',
    description: 'Answers about booking, pets, discounts, cancellation policy, and amenities at Villas Punta Uva in Punta Uva, Costa Rica.',
  },
  es: {
    title: 'Preguntas Frecuentes | Villas Punta Uva',
    description: 'Respuestas sobre reservas, mascotas, descuentos, política de cancelación y comodidades en Villas Punta Uva, Costa Rica.',
  },
}


const searchText = {
  en: {
    label: 'Search questions',
    placeholder: 'Search, e.g. pets, pool, cancellation, airport',
    clear: 'Clear search',
    results: (count) => `${count} ${count === 1 ? 'question' : 'questions'} found`,
    noResults: 'No questions match your search.',
    noResultsHelp: 'Ask us directly and we’ll be happy to help:',
    whatsapp: 'WhatsApp',
    email: 'Email',
  },
  es: {
    label: 'Buscar preguntas',
    placeholder: 'Buscar, ej. mascotas, piscina, cancelación, aeropuerto',
    clear: 'Borrar búsqueda',
    results: (count) => `${count} ${count === 1 ? 'pregunta encontrada' : 'preguntas encontradas'}`,
    noResults: 'Ninguna pregunta coincide con su búsqueda.',
    noResultsHelp: 'Escríbanos directamente y con gusto le ayudamos:',
    whatsapp: 'WhatsApp',
    email: 'Correo',
  },
}

function FAQItem({ question, answer, open, onToggle }) {
  return (
    <div className={styles.item}>
      <button type="button" className={styles.question} onClick={onToggle} aria-expanded={open}>
        <span>{question}</span>
        <LuChevronDown size={18} className={open ? styles.chevronOpen : styles.chevron} />
      </button>
      {open && <p className={styles.answer}>{answer}</p>}
    </div>
  )
}

export default function FAQPage() {
  const { language } = useLanguage()
  const sections = faqSections[language] ?? faqSections.en
  const [openKey, setOpenKey] = useState('0-0')
  const [searchParams] = useSearchParams()
  // The header search links here as /faq?q=… to show matching questions.
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '')
  const seo = seoText[language]
  const st = searchText[language] ?? searchText.en

  // Every word typed must appear in the question, answer, or section title.
  // Items keep their original keys so an open answer stays open while typing.
  const words = normalize(query).split(/\s+/).filter(Boolean)
  const visibleSections = useMemo(
    () =>
      sections
        .map((section, sectionIndex) => ({
          ...section,
          items: section.items
            .map((item, itemIndex) => ({ ...item, key: `${sectionIndex}-${itemIndex}` }))
            .filter((item) => {
              if (words.length === 0) return true
              const haystack = normalize(`${section.title} ${item.question} ${item.answer}`)
              return words.every((word) => haystack.includes(word))
            }),
        }))
        .filter((section) => section.items.length > 0),
    [sections, words.join(' ')],
  )
  const resultCount = visibleSections.reduce((total, section) => total + section.items.length, 0)

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: sections.flatMap((section) => section.items).map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  return (
    <div className={styles.page}>
      <SEO title={seo.title} description={seo.description} path="/faq" jsonLd={faqJsonLd} />
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <img src="/images/logos/logo-white.png" alt="" className={styles.heroIcon} />
          <h1 className={styles.heroTitle}>{language === 'es' ? 'Preguntas frecuentes' : 'Frequently Asked Questions'}</h1>
          <p className={styles.heroText}>
            {language === 'es'
              ? 'Respuestas rápidas sobre reservar y hospedarse con nosotros.'
              : 'Quick answers about booking and staying with us.'}
          </p>
        </div>
      </section>

      <section className={styles.list}>
        <div className={styles.search} role="search">
          <label htmlFor="faq-search" className={styles.srOnly}>{st.label}</label>
          <LuSearch size={20} className={styles.searchIcon} aria-hidden="true" />
          <input
            id="faq-search"
            type="search"
            className={styles.searchInput}
            placeholder={st.placeholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
          {query && (
            <button type="button" className={styles.searchClear} onClick={() => setQuery('')} aria-label={st.clear}>
              <LuX size={18} />
            </button>
          )}
        </div>
        {words.length > 0 && (
          <p className={styles.searchStatus} role="status">
            {resultCount > 0 ? st.results(resultCount) : st.noResults}
          </p>
        )}

        {resultCount === 0 && (
          <div className={styles.noResults}>
            <p>{st.noResultsHelp}</p>
            <div className={styles.noResultsLinks}>
              <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer">{st.whatsapp}</a>
              <a href={`mailto:${business.email}`}>{st.email}</a>
            </div>
          </div>
        )}

        {visibleSections.map((section) => (
          <div key={section.title} className={styles.section}>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            <div className={styles.sectionItems}>
              {section.items.map((faq) => (
                <FAQItem
                  key={faq.key}
                  question={faq.question}
                  answer={faq.answer}
                  open={openKey === faq.key}
                  onToggle={() => setOpenKey((current) => (current === faq.key ? null : faq.key))}
                />
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
