// Turns a typed search like "house for 4 people with pool" into
// { guests: 4, bedrooms: null, words: ['pool'] } so the header search can
// list villas that fit a group instead of looking for the literal words.
// Expects text already passed through normalizeSearch (lowercase, no accents).

const NUMBER_WORDS = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
  dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12,
}

const PEOPLE = '(?:people|persons?|guests?|adults?|pax|ppl|travell?ers|personas?|huespedes?|adultos?|viajeros?)'
const BEDROOMS = '(?:bedrooms?|bed ?rooms?|br|rooms?|habitacion(?:es)?|cuartos?|dormitorios?|recamaras?)'
const BEFORE_COUNT = '(?:for|sleeps?|sleeping|fits?|group of|party of|para|grupo de|capacidad (?:para|de))'

// Words that describe what the person wants rather than what to look for.
const FILLER = new Set([
  'a', 'an', 'the', 'for', 'with', 'and', 'of', 'to', 'in', 'at', 'i', 'we', 'me', 'us', 'our', 'my',
  'need', 'needs', 'want', 'looking', 'find', 'show', 'search', 'available', 'availability', 'any', 'some',
  'house', 'houses', 'home', 'homes', 'villa', 'villas', 'place', 'places', 'rental', 'rentals', 'stay', 'accommodation', 'lodging',
  'sleep', 'sleeps', 'people', 'guests', 'guest', 'group', 'total',
  'un', 'una', 'unos', 'unas', 'el', 'la', 'los', 'las', 'de', 'del', 'para', 'con', 'y', 'en', 'que', 'busco', 'buscamos', 'necesito', 'necesitamos', 'quiero',
  'casa', 'casas', 'lugar', 'alojamiento', 'hospedaje', 'disponible', 'disponibles', 'disponibilidad', 'personas', 'huespedes', 'grupo',
])

const NUMBER_WORD_PATTERN = new RegExp(`\\b(${Object.keys(NUMBER_WORDS).join('|')})\\b`, 'g')

export function parseQuery(normalized) {
  let text = ` ${normalized} `
  let guests = null
  let bedrooms = null

  // Spelled-out numbers become digits ("four people" -> "4 people"). Spanish
  // "un/una/uno" are left alone because they are usually articles.
  text = text.replace(NUMBER_WORD_PATTERN, (word) => String(NUMBER_WORDS[word]))

  const take = (pattern, setter) => {
    const match = text.match(pattern)
    if (!match) return
    const value = Number(match[1])
    if (value >= 1 && value <= 50) {
      setter(value)
      text = text.replace(match[0], ' ')
    }
  }

  take(new RegExp(`(\\d{1,2})\\s*-?\\s*${BEDROOMS}\\b`), (value) => { bedrooms = value })
  take(new RegExp(`(\\d{1,2})\\s*${PEOPLE}\\b`), (value) => { guests = value })
  if (guests == null) take(new RegExp(`\\b${BEFORE_COUNT}\\s+(\\d{1,2})\\b`), (value) => { guests = value })
  if (guests == null && /\b(couple|pareja)\b/.test(text)) {
    guests = 2
    text = text.replace(/\b(couple|pareja)\b/, ' ')
  }

  const allWords = text.split(/\s+/).filter(Boolean)
  const meaningful = allWords.filter((word) => !FILLER.has(word))
  const capacitySearch = guests != null || bedrooms != null

  // Drop filler only when something meaningful is left (so a search for just
  // "villa" still works), or when the search was about group size.
  const words = capacitySearch || meaningful.length > 0 ? meaningful : allWords

  return { guests, bedrooms, words }
}
