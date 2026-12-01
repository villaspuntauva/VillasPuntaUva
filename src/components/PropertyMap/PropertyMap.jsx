import { Link } from 'react-router-dom'
import styles from './PropertyMap.module.css'
import { useLanguage } from '../../i18n/LanguageContext'
import { suites } from '../../data/suites'

const MAP_IMAGE = '/images/map/villas-punta-uva-property-map.webp'

// The five villas shown on the aerial map, all on the main Villas Punta Uva
// property with the shared pool, gym, and yoga platform. Villa Cacha and
// Villa Carey are across the road at the sister property, Villas Arrecife.
const MAP_SLUGS = ['villa-presidente', 'villa-mariposa', 'villa-tucan', 'villa-angel', 'villa-colibri']

const mapVillas = MAP_SLUGS.map((slug) => suites.find((suite) => suite.slug === slug))
const sum = (list, key) => list.reduce((total, suite) => total + suite[key], 0)
const propertySleeps = sum(mapVillas, 'sleeps')
const propertyMaxGuests = sum(mapVillas, 'maxGuests')
const propertyBedrooms = sum(mapVillas, 'bedrooms')
const allSleeps = sum(suites, 'sleeps')
const roundedDown = Math.floor(propertySleeps / 10) * 10

const content = {
  en: {
    eyebrow: 'The property',
    heading: `Room for ${roundedDown}+ guests in one place`,
    text: `Five villas share one gated property with the infinity pool, gym, and yoga platform, so a group of ${propertySleeps} can stay together, or up to ${propertyMaxGuests} with extra guests. Need more room? Villa Cacha and Villa Carey are across the road at our sister property, Villas Arrecife, with their own private path to the beach, bringing the total to ${allSleeps} guests.`,
    villa: (suite) => `${suite.bedrooms} ${suite.bedrooms === 1 ? 'bedroom' : 'bedrooms'} · sleeps ${suite.sleeps}`,
    totalLabel: 'Whole property',
    total: `${propertyBedrooms} bedrooms · sleeps ${propertySleeps}`,
    alt: 'Aerial map of Villas Punta Uva showing Villa Presidente, Villa Mariposa, Villa Tucan, Villa Colibri, Villa Angel, the infinity pool, the gym and yoga platform, and Playa Punta Uva beyond the jungle',
    enlarge: 'Open the full-size map',
    listLabel: 'Villas on the property',
  },
  es: {
    eyebrow: 'La propiedad',
    heading: `Espacio para más de ${roundedDown} huéspedes en un solo lugar`,
    text: `Cinco villas comparten una misma propiedad cerrada con la piscina infinita, el gimnasio y la plataforma de yoga, así que un grupo de ${propertySleeps} personas puede hospedarse junto, o hasta ${propertyMaxGuests} con huéspedes adicionales. ¿Necesita más espacio? Villa Cacha y Villa Carey están al otro lado de la calle, en nuestra propiedad hermana Villas Arrecife, con su propio sendero privado a la playa, para un total de ${allSleeps} huéspedes.`,
    villa: (suite) => `${suite.bedrooms} ${suite.bedrooms === 1 ? 'habitación' : 'habitaciones'} · ${suite.sleeps} huéspedes`,
    totalLabel: 'Toda la propiedad',
    total: `${propertyBedrooms} habitaciones · ${propertySleeps} huéspedes`,
    alt: 'Mapa aéreo de Villas Punta Uva con Villa Presidente, Villa Mariposa, Villa Tucán, Villa Colibrí, Villa Ángel, la piscina infinita, el gimnasio y la plataforma de yoga, y Playa Punta Uva detrás de la selva',
    enlarge: 'Abrir el mapa en tamaño completo',
    listLabel: 'Villas en la propiedad',
  },
}

export default function PropertyMap({ id }) {
  const { language, localizePath } = useLanguage()
  const c = content[language] ?? content.en

  return (
    <section id={id} className={styles.section}>
      <a href={MAP_IMAGE} target="_blank" rel="noreferrer" className={styles.imageLink} aria-label={c.enlarge}>
        <img src={MAP_IMAGE} alt={c.alt} width="1080" height="1350" loading="lazy" className={styles.image} />
      </a>
      <div className={styles.text}>
        <p className={styles.eyebrow}>{c.eyebrow}</p>
        <h2>{c.heading}</h2>
        <p className={styles.body}>{c.text}</p>
        <ul className={styles.list} aria-label={c.listLabel}>
          {mapVillas.map((suite) => (
            <li key={suite.slug}>
              <Link to={localizePath(`/suites/${suite.slug}`)}>{suite.name}</Link>
              <span>{c.villa(suite)}</span>
            </li>
          ))}
          <li className={styles.total}>
            <strong>{c.totalLabel}</strong>
            <strong>{c.total}</strong>
          </li>
        </ul>
      </div>
    </section>
  )
}
