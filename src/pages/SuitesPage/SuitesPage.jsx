import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { IoBedOutline, IoPeopleOutline } from 'react-icons/io5'
import { LuBath } from 'react-icons/lu'
import { MdBeachAccess } from 'react-icons/md'
import BookingWidget from '../../sections/BookingWidget/BookingWidget'
import { findNearbyAvailableStay, getBeachAccess, getLocalizedSuites, getLowestNightlyRate, getMinNights, isSuiteAvailable } from '../../data/suites'
import { useAvailability } from '../../data/availability'
import styles from './SuitesPage.module.css'
import { useLanguage } from '../../i18n/LanguageContext'
import SEO from '../../components/SEO/SEO'
import { useCurrency } from '../../i18n/CurrencyContext'
import CurrencySwitch from '../../components/CurrencySwitch/CurrencySwitch'

const seoText = {
  en: {
    title: 'Punta Uva Vacation Rentals | 7 Villas & Rates',
    description: 'Compare 7 private villas in Punta Uva, Puerto Viejo, from studios to 5-bedroom homes for 10. Real-time availability. Book direct for the best rates.',
  },
  es: {
    title: 'Villas y Tarifas | Villas Punta Uva',
    description: 'Descubra 7 villas privadas en Punta Uva, Puerto Viejo, desde casas de 1 hasta 5 habitaciones. Vea disponibilidad y tarifas en tiempo real.',
  },
}

const initialBookingValue = {
  arrival: null,
  departure: null,
  guests: '1',
  kidsUnder5: 0,
  pets: 0,
}

function parseDateParam(value) {
  if (!value) return null

  const [year, month, day] = value.split('-').map(Number)

  if (!year || !month || !day) return null

  const date = new Date(year, month - 1, day)

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null
  }

  return date
}

function formatDateParam(date) {
  if (!date) return ''

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function getBookingValueFromParams(searchParams) {
  return {
    arrival: parseDateParam(searchParams.get('arrival')),
    departure: parseDateParam(searchParams.get('departure')),
    guests: searchParams.get('guests') || initialBookingValue.guests,
    kidsUnder5: Number(searchParams.get('kidsUnder5')) || 0,
    pets: Number(searchParams.get('pets')) || 0,
  }
}

function countNights(arrival, departure) {
  return Math.round((departure - arrival) / (1000 * 60 * 60 * 24))
}

function meetsMinNights(suite, arrival, departure) {
  return countNights(arrival, departure) >= getMinNights(suite, arrival)
}

function getMaxGuests(suite) {
  return suite.maxGuests ?? suite.sleeps
}

function formatStayRange(stay, locale) {
  const sameMonth =
    stay.arrival.getMonth() === stay.departure.getMonth() &&
    stay.arrival.getFullYear() === stay.departure.getFullYear()
  const start = stay.arrival.toLocaleDateString(locale, { month: 'short', day: 'numeric' })
  const end = sameMonth
    ? stay.departure.toLocaleDateString(locale, { day: 'numeric' })
    : stay.departure.toLocaleDateString(locale, { month: 'short', day: 'numeric' })

  return `${start} – ${end}`
}

function SuiteListingCard({ suite, dimmed, searchParams, stayBadge }) {
  const { language, locale, t, localizePath } = useLanguage()
  const { formatPrice } = useCurrency()
  const query = searchParams?.toString()
  const beach = getBeachAccess(suite, language)
  return (
    <Link
      to={localizePath(`/suites/${suite.slug}${query ? `?${query}` : ''}`)}
      className={`${styles.suiteCard} ${dimmed ? styles.suiteCardDimmed : ''}`}
    >
      <div className={styles.cardImageWrap}>
        <img
          src={suite.image}
          alt={suite.name}
          className={styles.cardImage}
          loading="lazy"
          decoding="async"
        />
        {stayBadge && <span className={styles.dateBadge}>{formatStayRange(stayBadge, locale)}</span>}
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardHeader}>
          <div>
            <h2 className={styles.cardTitle}>{suite.name}</h2>
            <p className={styles.cardLocation}>{suite.location}, Costa Rica</p>
          </div>
          <p className={styles.price}>
            <span className={styles.priceMeta}>{t('common.from')}</span> {formatPrice(getLowestNightlyRate(suite))}
            <span className={styles.priceNight}>/{t('common.night')}</span>
          </p>
        </div>
        <div className={styles.specs} aria-label={`${suite.name} details`}>
          <span className={styles.spec}>
            <IoBedOutline size={18} />
            {suite.bedrooms} {language === 'es' ? (suite.bedrooms === 1 ? 'cama' : 'camas') : (suite.bedrooms === 1 ? 'bed' : 'beds')}
          </span>
          <span className={styles.spec}>
            <LuBath size={18} />
            {suite.bathrooms} {language === 'es' ? (suite.bathrooms === 1 ? 'baño' : 'baños') : (suite.bathrooms === 1 ? 'bath' : 'baths')}
          </span>
          <span className={styles.spec}>
            <IoPeopleOutline size={18} />
            {t('suites.sleeps', { count: suite.sleeps })}
          </span>
        </div>
        <p className={`${styles.beachAccess} ${beach.privatePath ? styles.beachAccessPrivate : ''}`}>
          <MdBeachAccess size={18} aria-hidden="true" />
          {beach.label}
        </p>
      </div>
    </Link>
  )
}

export default function SuitesPage() {
  const { language, t, localizePath } = useLanguage()
  const availability = useAvailability()
  const seo = seoText[language]
  const localizedSuites = getLocalizedSuites(language)
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [bookingValue, setBookingValue] = useState(() => getBookingValueFromParams(searchParams))
  const [guestFilter, setGuestFilter] = useState(() => {
    const guestCount = Number(searchParams.get('guests'))
    return Number.isFinite(guestCount) && guestCount >= 1 ? guestCount : null
  })
  const [appliedStay, setAppliedStay] = useState(() => {
    const arrival = parseDateParam(searchParams.get('arrival'))
    const departure = parseDateParam(searchParams.get('departure'))
    return arrival && departure ? { arrival, departure } : null
  })
  const [error, setError] = useState('')

  const guestFilteredSuites = useMemo(() => {
    const filtered = localizedSuites.filter((suite) => !guestFilter || getMaxGuests(suite) >= guestFilter)

    if (!guestFilter && !appliedStay) return filtered

    return filtered
      .slice()
      .sort((a, b) => a.sleeps - b.sleeps || getLowestNightlyRate(a) - getLowestNightlyRate(b))
  }, [guestFilter, appliedStay, localizedSuites])

  const conflictSuites = useMemo(() => {
    if (!appliedStay) return []
    return guestFilteredSuites.filter((suite) => !isSuiteAvailable(suite.slug, appliedStay.arrival, appliedStay.departure))
  }, [guestFilteredSuites, appliedStay, availability])

  const similarDateSuites = useMemo(() => {
    if (!appliedStay) return []
    return conflictSuites
      .map((suite) => ({ suite, stay: findNearbyAvailableStay(suite.slug, appliedStay.arrival, appliedStay.departure) }))
      .filter(({ suite, stay }) => stay && meetsMinNights(suite, stay.arrival, stay.departure))
  }, [conflictSuites, appliedStay, availability])

  const unavailableSuites = conflictSuites.filter(
    (suite) => !similarDateSuites.some((item) => item.suite.id === suite.id),
  )

  const getSimilarStayParams = (stay) => {
    const params = new URLSearchParams(searchParams)
    params.set('arrival', formatDateParam(stay.arrival))
    params.set('departure', formatDateParam(stay.departure))
    return params
  }

  const filteredSuites = useMemo(() => {
    if (!appliedStay) return guestFilteredSuites
    return guestFilteredSuites.filter((suite) => isSuiteAvailable(suite.slug, appliedStay.arrival, appliedStay.departure))
  }, [guestFilteredSuites, appliedStay, availability])

  const availableSuites = appliedStay
    ? filteredSuites.filter((suite) => meetsMinNights(suite, appliedStay.arrival, appliedStay.departure))
    : filteredSuites
  const restrictedSuites = appliedStay
    ? filteredSuites.filter((suite) => !meetsMinNights(suite, appliedStay.arrival, appliedStay.departure))
    : []
  const restrictedMinNights = restrictedSuites.reduce(
    (most, suite) => Math.max(most, getMinNights(suite, appliedStay.arrival)),
    0,
  )

  // Dimmed (unavailable) cards must not carry the searched dates onward —
  // landing on that villa's page with those dates pre-filled would make it
  // look bookable and show a price, when it's actually not available then.
  const dimmedSearchParams = useMemo(() => {
    const params = new URLSearchParams(searchParams)
    params.delete('arrival')
    params.delete('departure')
    return params
  }, [searchParams])

  const handleSearch = ({ arrival, departure, guests, kidsUnder5, pets }) => {
    const guestCount = Number(guests)

    if (!arrival) {
      setError(t('booking.selectArrival'))
      return
    }

    if (!departure) {
      setError(t('booking.selectDeparture'))
      return
    }

    if (departure <= arrival) {
      setError(t('booking.checkoutAfterArrival'))
      return
    }

    if (!Number.isFinite(guestCount) || guestCount < 1) {
      setError(t('booking.selectGuest'))
      return
    }

    const params = new URLSearchParams({
      arrival: formatDateParam(arrival),
      departure: formatDateParam(departure),
      guests,
      kidsUnder5: String(kidsUnder5 || 0),
      pets: String(pets || 0),
    })

    setGuestFilter(guestCount)
    setAppliedStay({ arrival, departure })
    navigate(localizePath(`/suites?${params.toString()}#available-suites`), { replace: true })
    setError('')
  }

  const clearSearch = () => {
    setBookingValue(initialBookingValue)
    setGuestFilter(null)
    setAppliedStay(null)
    setSearchParams({})
    setError('')
  }

  return (
    <div className={styles.page}>
      <SEO title={seo.title} description={seo.description} path="/suites" />
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <img
            src="/images/logos/logo-white.png"
            alt=""
            className={styles.heroIcon}
          />
          <h1 className={styles.heroTitle}>{t('suites.title')}</h1>
          <p className={styles.heroText}>
            {t('suites.hero')}
          </p>
        </div>
      </section>

      <BookingWidget
        value={bookingValue}
        onChange={setBookingValue}
        onSearch={handleSearch}
      />

      <section id="available-suites" className={styles.listings} aria-label={t('suites.listings')}>
        {error && (
          <p className={styles.message} role="alert">
            {error}
          </p>
        )}

        {!error && availableSuites.length > 0 && (
          <div className={styles.filterBar}>
            <p>
              {guestFilter
                ? t('suites.showingFor', { count: guestFilter, unit: guestFilter === 1 ? t('common.guest').toLowerCase() : t('common.guests').toLowerCase() })
                : t('suites.showingAll')}
            </p>
            <div className={styles.filterActions}>
              {guestFilter && (
                <button type="button" className={styles.clearButton} onClick={clearSearch}>
                  {t('suites.clear')}
                </button>
              )}
              <CurrencySwitch />
            </div>
          </div>
        )}

        {guestFilteredSuites.length > 0 ? (
          <>
            {availableSuites.length > 0 && (
              <div className={styles.grid}>
                {availableSuites.map((suite) => (
                  <SuiteListingCard key={suite.id} suite={suite} dimmed={false} searchParams={searchParams} />
                ))}
              </div>
            )}

            {!error && restrictedSuites.length > 0 && (
              <>
                <div className={styles.message}>
                  <p>{t('suites.twoNightMinimum', { count: restrictedMinNights })}</p>
                  <p className={styles.messageSubtext}>{t('suites.twoNightMinimumException')}</p>
                </div>
                <div className={styles.grid}>
                  {restrictedSuites.map((suite) => (
                    <SuiteListingCard key={suite.id} suite={suite} dimmed searchParams={dimmedSearchParams} />
                  ))}
                </div>
              </>
            )}

            {!error && similarDateSuites.length > 0 && (
              <div className={styles.similarDates}>
                <h2 className={styles.similarTitle}>{t('suites.similarDates')}</h2>
                <div className={styles.grid}>
                  {similarDateSuites.map(({ suite, stay }) => (
                    <SuiteListingCard
                      key={suite.id}
                      suite={suite}
                      dimmed={false}
                      searchParams={getSimilarStayParams(stay)}
                      stayBadge={stay}
                    />
                  ))}
                </div>
              </div>
            )}

            {!error && unavailableSuites.length > 0 && (
              <>
                <div className={styles.message}>
                  <p>{t('suites.datesUnavailable')}</p>
                </div>
                <div className={styles.grid}>
                  {unavailableSuites.map((suite) => (
                    <SuiteListingCard key={suite.id} suite={suite} dimmed searchParams={dimmedSearchParams} />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className={styles.emptyState}>
            <h2>{t('suites.noMatch')}</h2>
            <p>{t('suites.smallerGroup')}</p>
            <button type="button" className={styles.emptyButton} onClick={clearSearch}>
              {t('suites.allSuites')}
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
