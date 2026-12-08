import { formatBoth } from '../utils/currency'
import { EXTRA_GUEST_NIGHTLY_FEE, PET_NIGHTLY_FEE } from './suites'

// FAQ content, shared by the FAQ page and the site-wide header search.

// Lowercase and strip accents so "politica" finds "política".
export const normalizeSearch = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const faqSectionsEn = [
  {
    title: 'Villas',
    items: [
      {
        question: 'How many guests can each villa sleep?',
        answer: 'It varies by villa, from a 2-guest studio up to a 10-guest villa. Each villa also allows a couple of extra guests beyond its base capacity for a nightly fee. Check each villa’s page for its exact capacity.',
      },
      {
        question: 'Where are the villas located?',
        answer: 'Punta Uva, Puerto Viejo, Limón, Costa Rica.',
      },
      {
        question: 'How far is the beach from the house?',
        answer: 'Most villas are about a 5-minute walk to Arrecife/Punta Uva Beach. Villa Cacha and Villa Carey are under a 5-minute walk via a private on-property path (about 7 minutes via the public access if the path is closed after heavy rain).',
      },
      {
        question: 'Is there a washer and dryer available?',
        answer: 'Yes, in Villa Mariposa, Villa Presidente, Villa Angel, Villa Cacha, and Villa Carey. In Villa Mariposa, Villa Presidente, Villa Angel, and Villa Carey, laundry is free for stays of 5 nights or more; for stays under 5 nights, there is a laundry fee of ₡4,500 (US$10) per night, charged for the whole reservation. Laundry in Villa Cacha is always free. Villa Tucan and Villa Colibrí do not have an in-unit washer/dryer.',
      },
      {
        question: 'Do you have a safe for valuables?',
        answer: 'Yes, a small safe is available in every villa for passports and valuables.',
      },
      {
        question: 'Is there parking available? Do I need a 4x4 vehicle? Can I get there without a car?',
        answer: 'We have free private parking located inside a gated property. We are located just off the main road and a 4x4 is not necessary — you can move around easily by bike, ATV, motorcycle, and more.',
      },
      {
        question: 'Do you have electric car charging?',
        answer: 'Yes. There is a public charging spot conveniently located a 2–5 minute walk from the villas. On-site charging at the property is also available for US$10 per day, charged for the full length of your stay.',
      },
    ],
  },
  {
    title: 'Getting Here',
    items: [
      {
        question: 'What is the closest airport?',
        answer: 'The closest airport is Limón International Airport (LIO), about 1 to 1.5 hours’ drive from the villas, but it has very few commercial flights. Most international travelers fly into Juan Santamaría International Airport (SJO) in San José, about a 5-hour drive away.',
      },
      {
        question: 'How far are the villas from the airport?',
        answer: 'From Juan Santamaría International Airport (SJO) in San José it is roughly 230 km (about 145 miles), around 5 hours by car or shuttle depending on traffic and weather. From Limón International Airport (LIO) it is about 1 to 1.5 hours.',
      },
      {
        question: 'What’s the best way to get here from the airport?',
        answer: 'Most guests fly into San José (SJO) and then either rent a car, book a shared shuttle, or book a private transfer. A rental car gives you the most freedom to explore. A shared shuttle is a relaxed, budget-friendly option that drops you off in the area. A private transfer is door to door on your schedule. Public buses from San José to Puerto Viejo are the cheapest option but take longer and have limited luggage space. Some travelers also take a domestic flight to Limón and drive about 1 to 1.5 hours from there.',
      },
      {
        question: 'Should I rent a car or take a shuttle?',
        answer: 'Rent a car if you want to explore beaches and towns along the coast, like Cahuita, Manzanillo, and Puerto Viejo, on your own schedule. A 4x4 isn’t needed, and we have free private parking inside our gated property. Take a shuttle or transfer if you would rather not drive: once you’re here, it’s easy to get around by bike, tuk-tuk, or taxi. If you drive from San José, plan to travel in daylight; the mountain highway through Braulio Carrillo National Park can be foggy and busy with trucks, and it is sometimes closed after heavy rain.',
      },
      {
        question: 'Can you help me book a rental car?',
        answer: 'Yes. We’re happy to recommend rental car companies we trust and help you get your car booked. Message us on WhatsApp at +506 6145 9916 or email villaspuntauva@gmail.com with your travel dates and arrival airport.',
      },
    ],
  },
  {
    title: 'Reservations and Policies',
    items: [
      {
        question: 'Is there a minimum number of nights?',
        answer: 'Most villas require a 2-night minimum stay. Villa Carey and Villa Colibrí have no minimum, so a single night is available at those two.',
      },
      {
        question: 'Do children count as guests?',
        answer: 'Kids 5 and under stay free and do not count toward your guest total.',
      },
      {
        question: 'Is there a fee for extra guests?',
        answer: `Yes, ${formatBoth(EXTRA_GUEST_NIGHTLY_FEE, 'en-US')} per night for each guest beyond a villa’s base capacity. An extra beach towel and bath towel are provided for that additional guest.`,
      },
      {
        question: 'Can I bring a pet?',
        answer: `Yes, every villa is pet-friendly. Pets are ${formatBoth(PET_NIGHTLY_FEE, 'en-US')} per night. Pets must be kept on a leash at all times anywhere on the property, and they are not allowed on the furniture.`,
      },
      {
        question: 'Does pricing change during the holidays?',
        answer: 'Yes, holiday rates apply for Christmas (Dec 23–30) and New Year’s (Dec 31–Jan 2), shown automatically when those dates are selected.',
      },
      {
        question: 'Are there any discounts available?',
        answer: 'Yes — stays of 7 nights or more receive 10% off, stays of 28 nights or more (monthly stays) receive 35% off, and bookings made within 7 days of arrival also receive a 10% last-minute discount.',
      },
      {
        question: 'Is early check-in or late check-out available?',
        answer: 'It depends on whether we have another reservation right before or after yours. When it’s available, up to 2 hours early or late is usually free — anything beyond that comes with an extra fee. Message us on WhatsApp ahead of your stay and we’ll let you know what’s possible for your dates.',
      },
      {
        question: 'How do I book?',
        answer: 'Message us on WhatsApp at +506 6145 9916 to book your stay.',
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'Zelle, Canadian e-Transfer, Wise, national SINPE or bank transfer, and on some occasions international wire transfer.',
      },
      {
        question: 'What is your cancellation policy?',
        answer: 'A 50% deposit is required to confirm your reservation and block your dates. Cancel up to 14 days before arrival for a full refund of your deposit. The remaining 50% balance is due exactly 14 days before arrival. Cancellations made within 14 days of arrival are not eligible for a refund.',
      },
      {
        question: 'What is your cancellation policy for long-term stays?',
        answer: 'A 50% deposit is required to confirm your reservation and block your dates. Cancel up to 1 month before arrival for a full refund of your deposit. The remaining 50% balance is due exactly 1 month before arrival. Cancellations made within 1 month of arrival are not eligible for a refund.',
      },
    ],
  },
  {
    title: 'Services and Amenities',
    items: [
      {
        question: 'Do you provide beach towels and beach chairs?',
        answer: 'Yes.',
      },
      {
        question: 'Could you help us book a private chef, daily cleaning, or massages at the villa?',
        answer: 'Yes, we can provide the contacts for all of that once you’ve reserved.',
      },
      {
        question: 'What tours do you recommend for us?',
        answer: 'In the Caribbean, there are plenty of tours to choose from, including our favorites: ziplining, surf lessons, chocolate tours, horseback riding, bird/animal night tours, and snorkel tours.',
      },
      {
        question: 'Can I drink the tap water?',
        answer: 'We recommend drinking the filtered water we provide from our water dispenser rather than tap water (the dispenser is not included at Villa Colibrí). If you have health concerns, bottled water is sold at nearby stores.',
      },
      {
        question: 'What if my question isn’t answered here?',
        answer: 'Message us on WhatsApp at +506 6145 9916 or email villaspuntauva@gmail.com — we’re happy to help.',
      },
    ],
  },
]

const faqSectionsEs = [
  {
    title: 'Villas',
    items: [
      {
        question: '¿Cuántos huéspedes caben en cada villa?',
        answer: 'Varía según la villa, desde un estudio para 2 personas hasta una villa para 10. Cada villa también permite algunos huéspedes adicionales sobre su capacidad base por un cargo por noche. Consulte la página de cada villa para ver su capacidad exacta.',
      },
      {
        question: '¿Dónde están ubicadas las villas?',
        answer: 'Punta Uva, Puerto Viejo, Limón, Costa Rica.',
      },
      {
        question: '¿Qué tan lejos está la playa de la casa?',
        answer: 'La mayoría de las villas están a unos 5 minutos caminando de la playa Arrecife/Punta Uva. Villa Cacha y Villa Carey están a menos de 5 minutos por un sendero privado dentro de la propiedad (unos 7 minutos por el acceso público si el sendero se cierra después de lluvias fuertes).',
      },
      {
        question: '¿Hay lavadora y secadora disponibles?',
        answer: 'Sí, en Villa Mariposa, Villa Presidente, Villa Angel, Villa Cacha y Villa Carey. En Villa Mariposa, Villa Presidente, Villa Angel y Villa Carey, la lavandería es gratuita para estadías de 5 noches o más; para estadías de menos de 5 noches, hay un cargo de lavandería de ₡4 500 (US$10) por noche, aplicado a toda la reserva. La lavandería en Villa Cacha siempre es gratuita. Villa Tucan y Villa Colibrí no cuentan con lavadora/secadora en la unidad.',
      },
      {
        question: '¿Tienen caja fuerte para objetos de valor?',
        answer: 'Sí, cada villa cuenta con una pequeña caja fuerte para pasaportes y objetos de valor.',
      },
      {
        question: '¿Hay estacionamiento disponible? ¿Necesito un vehículo 4x4? ¿Puedo llegar sin carro?',
        answer: 'Contamos con estacionamiento privado y gratuito dentro de una propiedad cerrada. Estamos ubicados a poca distancia de la carretera principal y no se necesita un 4x4 — puede moverse fácilmente en bicicleta, ATV, motocicleta y más.',
      },
      {
        question: '¿Tienen carga para carros eléctricos?',
        answer: 'Sí. Hay un punto de carga público convenientemente ubicado a 2–5 minutos caminando de las villas. También ofrecemos carga dentro de la propiedad por US$10 por día, cobrado por toda la duración de su estadía.',
      },
    ],
  },
  {
    title: 'Cómo llegar',
    items: [
      {
        question: '¿Cuál es el aeropuerto más cercano?',
        answer: 'El aeropuerto más cercano es el Aeropuerto Internacional de Limón (LIO), a unas 1 a 1,5 horas en carro de las villas, pero tiene muy pocos vuelos comerciales. La mayoría de los viajeros internacionales llegan al Aeropuerto Internacional Juan Santamaría (SJO) en San José, a unas 5 horas en carro.',
      },
      {
        question: '¿A qué distancia están las villas del aeropuerto?',
        answer: 'Desde el Aeropuerto Internacional Juan Santamaría (SJO) en San José son aproximadamente 230 km, unas 5 horas en carro o shuttle según el tráfico y el clima. Desde el Aeropuerto Internacional de Limón (LIO) son unas 1 a 1,5 horas.',
      },
      {
        question: '¿Cuál es la mejor forma de llegar desde el aeropuerto?',
        answer: 'La mayoría de los huéspedes llegan a San José (SJO) y luego alquilan un carro, reservan un shuttle compartido o contratan un traslado privado. Un carro alquilado le da más libertad para explorar. El shuttle compartido es una opción cómoda y económica que le deja en la zona. El traslado privado es puerta a puerta y a su horario. Los buses públicos de San José a Puerto Viejo son la opción más barata, pero tardan más y tienen poco espacio para equipaje. Algunos viajeros también toman un vuelo nacional a Limón y desde ahí manejan entre 1 y 1,5 horas.',
      },
      {
        question: '¿Me conviene alquilar un carro o tomar un shuttle?',
        answer: 'Alquile un carro si quiere explorar a su ritmo las playas y pueblos de la costa, como Cahuita, Manzanillo y Puerto Viejo. No se necesita 4x4 y contamos con estacionamiento privado y gratuito dentro de nuestra propiedad cerrada. Tome un shuttle o traslado si prefiere no manejar: una vez aquí es fácil moverse en bicicleta, tuk-tuk o taxi. Si maneja desde San José, planee viajar de día; la carretera de montaña que atraviesa el Parque Nacional Braulio Carrillo puede tener neblina y mucho tráfico de camiones, y a veces se cierra después de lluvias fuertes.',
      },
      {
        question: '¿Me pueden ayudar a reservar un carro de alquiler?',
        answer: 'Sí. Con gusto le recomendamos compañías de alquiler de carros de confianza y le ayudamos a reservar su carro. Escríbanos por WhatsApp al +506 6145 9916 o al correo villaspuntauva@gmail.com con sus fechas de viaje y el aeropuerto de llegada.',
      },
    ],
  },
  {
    title: 'Reservas y políticas',
    items: [
      {
        question: '¿Hay un mínimo de noches?',
        answer: 'La mayoría de las villas requieren una estadía mínima de 2 noches. Villa Carey y Villa Colibrí no tienen mínimo, por lo que una sola noche está disponible en esas dos.',
      },
      {
        question: '¿Los niños cuentan como huéspedes?',
        answer: 'Los niños de 5 años o menos se hospedan gratis y no cuentan dentro del total de huéspedes.',
      },
      {
        question: '¿Hay un cargo por huéspedes adicionales?',
        answer: `Sí, ${formatBoth(EXTRA_GUEST_NIGHTLY_FEE, 'es-CR')} por noche por cada huésped adicional a la capacidad base de la villa. Se incluye una toalla de playa y una toalla de baño adicionales para ese huésped.`,
      },
      {
        question: '¿Puedo llevar una mascota?',
        answer: `Sí, todas las villas son pet-friendly. Las mascotas tienen un costo de ${formatBoth(PET_NIGHTLY_FEE, 'es-CR')} por noche. Las mascotas deben estar con correa en todo momento en cualquier parte de la propiedad y no se permite que se suban a los muebles.`,
      },
      {
        question: '¿Las tarifas cambian en fechas festivas?',
        answer: 'Sí, se aplican tarifas especiales en Navidad (23–30 de diciembre) y Año Nuevo (31 de diciembre–2 de enero), que se muestran automáticamente al seleccionar esas fechas.',
      },
      {
        question: '¿Hay descuentos disponibles?',
        answer: 'Sí: las estadías de 7 noches o más reciben un 10% de descuento, las estadías de 28 noches o más (mensuales) reciben un 35% de descuento, y las reservas hechas dentro de los 7 días previos a la llegada también reciben un 10% de descuento de última hora.',
      },
      {
        question: '¿Está disponible el check-in temprano o el check-out tardío?',
        answer: 'Depende de si tenemos otra reserva justo antes o después de la suya. Cuando está disponible, hasta 2 horas antes o después suele ser gratis — cualquier tiempo adicional tiene un cargo extra. Escríbanos por WhatsApp antes de su estadía y le confirmamos qué es posible para sus fechas.',
      },
      {
        question: '¿Cómo puedo reservar?',
        answer: 'Envíenos un mensaje por WhatsApp al +506 6145 9916 para reservar su estadía.',
      },
      {
        question: '¿Qué métodos de pago aceptan?',
        answer: 'Zelle, e-Transfer canadiense, Wise, SINPE nacional o transferencia bancaria, y en algunas ocasiones transferencia bancaria internacional.',
      },
      {
        question: '¿Cuál es su política de cancelación?',
        answer: 'Se requiere un depósito del 50% para confirmar su reserva y bloquear sus fechas. Puede cancelar hasta 14 días antes de la llegada y recibirá un reembolso completo de su depósito. El 50% restante del pago se solicita exactamente 14 días antes de la llegada. Las cancelaciones realizadas dentro de los 14 días previos a la llegada no son elegibles para reembolso.',
      },
      {
        question: '¿Cuál es su política de cancelación para estadías largas?',
        answer: 'Se requiere un depósito del 50% para confirmar su reserva y bloquear sus fechas. Puede cancelar hasta 1 mes antes de la llegada y recibirá un reembolso completo de su depósito. El 50% restante del pago se solicita exactamente 1 mes antes de la llegada. Las cancelaciones realizadas dentro de 1 mes de la llegada no son elegibles para reembolso.',
      },
    ],
  },
  {
    title: 'Servicios y comodidades',
    items: [
      {
        question: '¿Proveen toallas de playa y sillas de playa?',
        answer: 'Sí.',
      },
      {
        question: '¿Nos pueden ayudar a reservar chef privado, limpieza diaria o masajes en la villa?',
        answer: 'Sí, podemos brindarle los contactos para todo eso una vez que haya reservado.',
      },
      {
        question: '¿Qué tours nos recomiendan?',
        answer: 'En el Caribe hay muchos tours entre los cuales elegir, incluyendo nuestros favoritos: canopy, clases de surf, tours de chocolate, cabalgatas, tours nocturnos de aves/animales y tours de esnórquel.',
      },
      {
        question: '¿Puedo tomar el agua del grifo?',
        answer: 'Recomendamos tomar el agua filtrada de nuestro dispensador en lugar del agua del grifo (el dispensador no está incluido en Villa Colibrí). Si tiene inquietudes de salud, en las tiendas cercanas se vende agua embotellada.',
      },
      {
        question: '¿Y si mi pregunta no está aquí?',
        answer: 'Escríbanos por WhatsApp al +506 6145 9916 o al correo villaspuntauva@gmail.com — con gusto le ayudamos.',
      },
    ],
  },
]

export const faqSections = { en: faqSectionsEn, es: faqSectionsEs }
