import { Link } from 'react-router-dom'
import { IoBedOutline } from 'react-icons/io5'
import { LuBath } from 'react-icons/lu'
import { HiArrowRight } from 'react-icons/hi'
import { MdBeachAccess } from 'react-icons/md'
import PlaceholderImage from '../PlaceholderImage/PlaceholderImage'
import styles from './SuiteCard.module.css'
import { useLanguage } from '../../i18n/LanguageContext'

// The whole card links to the villa, and the details sit under the photo at
// all times, so phones (which have no hover) open the villa in one tap.
export default function SuiteCard({ name, slug, image, bedrooms, bathrooms, description, beachAccess }) {
  const { t, localizePath } = useLanguage()
  return (
    <Link to={localizePath(`/suites/${slug}`)} className={styles.card}>
      <div className={styles.front}>
        {image ? (
          <div className={styles.imageWrap}>
            <img
              src={image}
              alt={name}
              className={styles.suiteImage}
              loading="lazy"
              decoding="async"
            />
          </div>
        ) : (
          <PlaceholderImage label={name} aspectRatio="4/3" />
        )}
        <div className={styles.frontOverlay}>
          <img
            src="/images/logos/logo-white.png"
            alt=""
            className={styles.frontIcon}
          />
          <h3 className={styles.frontName}>{name}</h3>
          {beachAccess && (
            <p className={`${styles.frontBeach} ${beachAccess.privatePath ? styles.frontBeachPrivate : ''}`}>
              <MdBeachAccess size={14} aria-hidden="true" />
              {beachAccess.label}
            </p>
          )}
        </div>
      </div>

      <div className={styles.details}>
        <div className={styles.specs}>
          <span className={styles.spec}>
            <IoBedOutline size={18} />
            {bedrooms} {bedrooms === 1 ? t('common.guest').replace('Guest', 'Bed').replace('Huésped', 'Cama') : (t('common.guest').replace('Guest', 'Beds').replace('Huésped', 'Camas'))}
          </span>
          <span className={styles.spec}>
            <LuBath size={18} />
            {bathrooms} {bathrooms === 1 ? (t('common.guest').startsWith('H') ? 'Baño' : 'Bath') : (t('common.guest').startsWith('H') ? 'Baños' : 'Baths')}
          </span>
        </div>
        <p className={styles.desc}>{description}</p>
        <span className={styles.viewLink}>
          {t('suites.viewDetails')} <HiArrowRight size={18} />
        </span>
      </div>
    </Link>
  )
}
