import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { LuMapPin } from 'react-icons/lu'
import styles from './LocationPage.module.css'
import { useLanguage } from '../../i18n/LanguageContext'
import SEO from '../../components/SEO/SEO'
import PropertyMap from '../../components/PropertyMap/PropertyMap'

const seoText = {
  en: {
    title: 'Location | 5-Min Walk to Punta Uva Beach, Puerto Viejo',
    description: "Villas Punta Uva sits a 5-minute walk to Playa Arrecife/Punta Uva Beach — one of the World's 50 Best Beaches",
  },
  es: {
    title: 'Ubicación | Playa Punta Uva, Puerto Viejo',
    description: 'Villas Punta Uva está a 5 minutos caminando de Playa Arrecife/Punta Uva — una de las 50 Mejores Playas del Mundo',
  },
}

const GOOGLE_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Villas+Punta+Uva%2C+Puerto+Viejo%2C+Lim%C3%B3n%2C+Costa+Rica'
const GOOGLE_MAPS_EMBED_URL = 'https://www.google.com/maps?cid=7772503930306224621&output=embed'
const PUNTA_UVA_BEACH_MAPS_URL = 'https://maps.app.goo.gl/FcyoXvCmKSrKsCDD7'
const VILLAS_ARRECIFE_WAZE_URL = 'https://waze.com/ul/hd1tny67yu'

const CITATION_LINKS = {
  cite1: 'https://ticotimes.net/2025/05/13/costa-ricas-punta-uva-beach-named-among-top-50-beaches-for-2025',
  cite2: 'https://ticotimes.net/2026/03/22/costa-rica-named-best-nature-destination-at-forbes-travel-awards-2026',
}

export default function LocationPage() {
  const { language, t, localizePath } = useLanguage()
  const seo = seoText[language]
  const videoRef = useRef(null)
  // The Google Maps iframe sets Google cookies and sends the visitor's IP to
  // Google, so it only loads after an explicit click (see /cookies).
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Client-side route changes mount this <video> without a full page
    // load, which some mobile browsers (notably iOS Safari) don't treat as
    // a reliable autoplay trigger — so kick off playback explicitly instead
    // of relying on the autoplay attribute alone.
    const tryPlay = () => video.play().catch(() => {})

    if (video.readyState >= 2) {
      tryPlay()
    } else {
      video.addEventListener('loadeddata', tryPlay, { once: true })
      return () => video.removeEventListener('loadeddata', tryPlay)
    }
  }, [])

  const citations = [
    {
      title: t('pages.locationProofCite1Title'),
      text: t('pages.locationProofCite1Text'),
      source: t('pages.locationProofCite1Source'),
      url: CITATION_LINKS.cite1,
    },
    {
      title: t('pages.locationProofCite2Title'),
      text: t('pages.locationProofCite2Text'),
      source: t('pages.locationProofCite2Source'),
      url: CITATION_LINKS.cite2,
    },
  ]

  return (
    <div className={styles.page}>
      <SEO title={seo.title} description={seo.description} path="/location" />

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <img
            src="/images/logos/logo-white.png"
            alt=""
            className={styles.heroIcon}
          />
          <h1 className={styles.heroTitle}>{t('pages.location')}</h1>
          <p className={styles.heroText}>{t('pages.locationHero')}</p>
        </div>
      </section>

      <section className={styles.mapSection}>
        <div className={styles.mapFrame}>
          {mapLoaded ? (
            <iframe
              className={styles.mapEmbed}
              src={GOOGLE_MAPS_EMBED_URL}
              title={t('pages.locationMapTitle')}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className={styles.mapConsent}>
              <LuMapPin size={32} aria-hidden="true" />
              <p>
                {t('pages.mapConsentText')}{' '}
                <Link to={localizePath('/cookies')}>{t('pages.mapConsentLink')}</Link>
              </p>
              <button type="button" className={styles.mapConsentBtn} onClick={() => setMapLoaded(true)}>
                {t('pages.mapConsentBtn')}
              </button>
            </div>
          )}
        </div>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noreferrer"
          className={styles.mapSectionBtn}
        >
          <LuMapPin size={17} />
          {t('pages.locationGetDirections')}
        </a>
      </section>

      {/* Section 1: Location to the beach */}
      <section id="beach" className={styles.beachSection}>
        <div
          className={styles.beachImage}
          style={{ backgroundImage: "url('/images/beach/beach-2.webp')" }}
          role="img"
          aria-label={t('pages.altBeach2')}
        />
        <div className={styles.beachContent}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>{t('pages.locationBeachEyebrow')}</p>
            <h2>{t('pages.locationBeachHeading')}</h2>
          </div>
          <p className={styles.bodyText}>{t('pages.locationBeachText')}</p>
          <a
            href={PUNTA_UVA_BEACH_MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className={styles.mapBtn}
          >
            {t('pages.locationBeachDirections')}
          </a>
        </div>
      </section>

      {/* Section 2: Where we're located / getting around */}
      <section id="getting-around" className={styles.areaSection}>
        <div className={styles.areaContent}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>{t('pages.locationAreaEyebrow')}</p>
            <h2>{t('pages.locationAreaHeading')}</h2>
          </div>
          <p className={styles.bodyText}>{t('pages.locationAreaText')}</p>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className={styles.mapBtn}
          >
            {t('pages.locationGetDirections')}
          </a>
        </div>
        <div
          className={styles.areaImage}
          style={{ backgroundImage: "url('/images/beach/beach-4.webp')" }}
          role="img"
          aria-label={t('pages.altBeach4')}
        />
      </section>

      {/* Section 3: Villas Punta Uva & sister property Villas Arrecife */}
      <section id="sister" className={styles.sisterSection}>
        <div className={styles.sisterText}>
          <p className={styles.eyebrow}>{t('pages.locationSisterEyebrow')}</p>
          <h2>{t('pages.locationSisterHeading')}</h2>
          <p className={styles.bodyText}>{t('pages.locationSisterText')}</p>
          <a
            href={VILLAS_ARRECIFE_WAZE_URL}
            target="_blank"
            rel="noreferrer"
            className={styles.mapBtn}
          >
            {t('pages.locationSisterBtn')}
          </a>
        </div>
        <div
          className={styles.sisterImage}
          style={{ backgroundImage: "url('/images/beach/beach-14.webp')" }}
          role="img"
          aria-label={t('pages.altBeach14')}
        />
      </section>

      {/* Aerial map of the property and group capacity */}
      <PropertyMap id="property-map" />

      {/* Section 4: Caribbean side vs Pacific side */}
      <section id="compare" className={styles.compareSection}>
        <div className={styles.compareText}>
          <p className={styles.eyebrow}>{t('pages.locationCompareEyebrow')}</p>
          <h2>{t('pages.locationCompareHeading')}</h2>
          <p className={styles.bodyText}>{t('pages.locationCompareText')}</p>
          <Link to={localizePath('/puerto-viejo-costa-rica')} className={styles.mapBtn}>
            {t('pages.locationCompareBtn')}
          </Link>
        </div>
        <div className={styles.compareImages}>
          <div
            className={styles.compareImage}
            style={{ backgroundImage: "url('/images/puerto-viejo/beaches/playa-chiquita-reef-shoreline-aerial-costa-rica.webp')" }}
            role="img"
            aria-label={t('pages.altArrecife')}
          />
          <div
            className={styles.compareImage}
            style={{ backgroundImage: "url('/images/puerto-viejo/beaches/punta-uva-point-jungle-costa-rica.webp')" }}
            role="img"
            aria-label={t('pages.altBeach13')}
          />
        </div>
      </section>

      <section
        id="proof"
        className={styles.proofSection}
        style={{ backgroundImage: "url('/images/puerto-viejo/beaches/caribbean-beach-aerial-costa-rica.webp')" }}
      >
        <div className={styles.proofContent}>
          <p className={styles.eyebrowLight}>{t('pages.locationProofEyebrow')}</p>
          <h2 className={styles.proofHeading}>{t('pages.locationProofHeading')}</h2>

          <div className={styles.citations}>
            {citations.map((citation) => (
              <a
                key={citation.title}
                href={citation.url}
                target="_blank"
                rel="noreferrer"
                className={styles.citationCard}
                aria-label={`${citation.title} — ${citation.source} (${t('common.newTab')})`}
              >
                <h3 className={styles.citationTitle}>{citation.title}</h3>
                <p className={styles.citationText}>{citation.text}</p>
                <span className={styles.citationSource}>{citation.source}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.gallerySection}>
        <h2 className={styles.galleryHeading}>{t('pages.locationGallery')}</h2>
        <p className={styles.galleryText}>{t('pages.locationGalleryText')}</p>
        <video
          ref={videoRef}
          className={styles.galleryVideo}
          src="/videos/punta-uva-beach.mp4"
          poster="/videos/punta-uva-beach-poster.webp"
          aria-label={t('pages.altBeachVideo')}
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="auto"
        />
      </section>
    </div>
  )
}
