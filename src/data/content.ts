/**
 * Todo el contenido editable de la landing.
 * Lo que va entre [CORCHETES] está pendiente de confirmar con el consultorio:
 * no lo publiques así, reemplázalo con el dato real.
 */
import type { ImageMetadata } from 'astro';

import fotoInterior from '../assets/consultorio-interior.jpg';
import fotoFachada from '../assets/consultorio-fachada.jpg';
import fotoImplantes from '../assets/implantes.jpg';
import fotoCirugia from '../assets/cirugia-oral.jpg';
import fotoDentista from '../assets/dentista.jpg';

// ─── Consultorio ────────────────────────────────────────────────────────────

const whatsappNumber = '527331338703';

export const clinic = {
  name: 'DentalHealth Iguala',
  fullName: 'DentalHealth Iguala – Cuidado Dental',
  tagline: 'Cuidado dental en Iguala de la Independencia',
  phone: {
    display: '733 133 8703',
    href: 'tel:7331338703',
  },
  address: {
    street: 'Periférico Norte S/N',
    neighborhood: 'Col. Benito Juárez II',
    place: 'Plaza Paseo PeriNorte',
    unit: 'Local 4',
    city: 'Iguala de la Independencia',
    state: 'Gro.',
  },
  hours: [
    { days: '[DÍAS]', time: '[HORARIO]' },
    { days: '[DÍAS]', time: '[HORARIO]' },
  ],
  maps: {
    directions:
      'https://www.google.com/maps/search/?api=1&query=Plaza+Paseo+PeriNorte+Perif%C3%A9rico+Norte+Iguala+de+la+Independencia+Guerrero',
    embed:
      'https://www.google.com/maps?q=Plaza+Paseo+PeriNorte,+Perif%C3%A9rico+Norte,+Iguala+de+la+Independencia,+Gro.&output=embed',
  },
  facebook: 'https://www.facebook.com/profile.php?id=100089322221221',
  cofepris: '[NÚMERO]',
  privacyUrl: '', // [URL DEL AVISO DE PRIVACIDAD]: mientras esté vacío se muestra como pendiente
  year: 2026,
};

/** Enlace a WhatsApp con un mensaje ya escrito, para que el paciente no tenga que pensar qué decir. */
export function whatsapp(message = 'Hola, me gustaría agendar una cita.') {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const messages = {
  general: 'Hola, me gustaría agendar una cita.',
  urgencia: 'Hola, tengo dolor en un diente y quisiera una cita lo antes posible.',
  implantes: 'Hola, quiero información sobre implantes dentales.',
  cirugia: 'Hola, quiero información sobre la cirugía de muelas del juicio.',
};

// ─── Navegación ─────────────────────────────────────────────────────────────

export const nav = [
  { label: 'Tratamientos', href: '#tratamientos' },
  { label: 'Tu primera visita', href: '#primera-visita' },
  { label: 'Preguntas', href: '#preguntas' },
  { label: 'Contacto', href: '#contacto' },
];

// ─── Franja de urgencias ────────────────────────────────────────────────────

export const urgency = {
  lead: '¿Dolor intenso en un diente?',
  aside: 'No lo ignores —', // se oculta en celulares para que la franja quepa en dos líneas
  text: 'escríbenos y te damos cita lo antes posible',
};

// ─── Hero ───────────────────────────────────────────────────────────────────

export const hero = {
  label: 'Implantes · Cirugía oral · Cuidado dental en Iguala',
  title: 'Una sonrisa sana se nota.',
  titleAccent: 'Y se siente.',
  text: 'Desde una limpieza hasta implantes y muelas del juicio: atención básica y de especialidad en Plaza Paseo PeriNorte. Antes de empezar, te explicamos cada paso.',
  images: {
    interior: { src: fotoInterior, alt: '[Describe la foto: interior del consultorio de DentalHealth Iguala]' },
    fachada: { src: fotoFachada, alt: '[Describe la foto: fachada del Local 4 en Plaza Paseo PeriNorte]' },
  },
};

// ─── Tratamientos ───────────────────────────────────────────────────────────

export type FeaturedTreatment = {
  title: string;
  text: string;
  cta: string;
  message: string;
  image: { src: ImageMetadata; alt: string };
};

export const featured: FeaturedTreatment[] = [
  {
    title: 'Implantes dentales',
    text: 'Si te falta una o más piezas, un implante te ayuda a recuperar la función al masticar, la estética y la seguridad al sonreír.',
    cta: 'Pregunta por implantes',
    message: messages.implantes,
    image: { src: fotoImplantes, alt: '[Describe la foto: tratamiento de implantes en el consultorio]' },
  },
  {
    title: 'Cirugía oral y muelas del juicio',
    text: 'Cirugía de terceros molares y extracción de dientes retenidos. Te explicamos qué vamos a hacer y cómo cuidarte después.',
    cta: 'Pregunta por tu muela',
    message: messages.cirugia,
    image: { src: fotoCirugia, alt: '[Describe la foto: cirugía oral en el consultorio]' },
  },
];

export const services = [
  { name: 'Endodoncia', text: 'Tratamiento de conducto para salvar un diente dañado o infectado.' },
  { name: 'Ortodoncia', text: 'Brackets para alinear tus dientes y mejorar tu mordida.' },
  { name: 'Odontopediatría', text: 'Atención dental para niñas y niños.' },
  { name: 'Prótesis fija y removible', text: 'Coronas, puentes y placas para reponer dientes.' },
  { name: 'Limpiezas y resinas', text: 'Limpieza profesional y rellenos del color de tu diente.' },
  { name: 'Blanqueamiento', text: 'Aclara el tono de tus dientes con supervisión profesional.' },
  { name: 'Bichectomía', text: 'Cirugía para afinar el contorno de las mejillas.' },
  { name: 'Valoración y plan de tratamiento', text: 'Revisamos tu boca y te proponemos un plan con tiempos y costos.' },
  { name: 'Higiene y prevención', text: 'Revisiones y hábitos para evitar problemas antes de que empiecen.' },
];

// ─── Primera visita ─────────────────────────────────────────────────────────

export const steps = [
  {
    title: 'Nos escribes',
    text: 'Por WhatsApp o por teléfono. Nos cuentas qué te pasa y buscamos el horario que te acomode.',
  },
  {
    title: 'Revisión y explicación',
    text: 'Te revisamos con calma y te explicamos qué tienes y qué opciones hay, con tiempos y costos claros.',
  },
  {
    title: 'Tú decides',
    text: 'Sin presiones. Eliges cuándo empezar, o te llevas tu plan para pensarlo con calma.',
  },
];

// ─── Quién te atiende (de 1 a 3 dentistas) ──────────────────────────────────

export type Dentist = {
  name: string;
  specialty: string;
  license: string; // Cédula profesional
  institution: string;
  photo: { src: ImageMetadata; alt: string };
  /** Solo para quien realiza bichectomía u otro procedimiento de especialidad. */
  specialistLicense?: string;
  certification?: string;
};

export const dentists: Dentist[] = [
  {
    name: '[NOMBRE DEL DENTISTA]',
    specialty: '[ESPECIALIDAD]',
    license: '[CÉDULA PROFESIONAL]',
    institution: '[INSTITUCIÓN]',
    photo: { src: fotoDentista, alt: '[NOMBRE DEL DENTISTA] en el consultorio' },
    specialistLicense: '[CÉDULA DE ESPECIALISTA]',
    certification: '[CERTIFICADO VIGENTE: CONSEJO Y VIGENCIA]',
  },
  // Para agregar otro dentista, copia el bloque de arriba.
  // Borra `specialistLicense` y `certification` si no aplican.
];

export const licenseLookupUrl = 'https://www.cedulaprofesional.sep.gob.mx/';

// ─── Preguntas frecuentes ───────────────────────────────────────────────────

export const faqs = [
  {
    q: '¿Atienden urgencias por dolor?',
    a: 'Sí. Si tienes dolor intenso, escríbenos por WhatsApp y te damos cita lo antes posible. [CONFIRMAR SI ATIENDEN URGENCIAS FUERA DE HORARIO].',
  },
  {
    q: '¿Cuánto cuesta la primera consulta?',
    a: 'La primera consulta cuesta [PRECIO]. En ella te revisamos y te explicamos tus opciones, con tiempos y costos, antes de empezar cualquier tratamiento.',
  },
  {
    q: '¿Qué formas de pago aceptan?',
    a: 'Aceptamos [FORMAS DE PAGO]. [CONFIRMAR SI HAY PAGOS EN PARTES PARA TRATAMIENTOS LARGOS].',
  },
  {
    q: '¿Siempre hay que sacar las muelas del juicio?',
    a: 'No siempre. Si salen derechas, no duelen y se pueden limpiar bien, muchas veces pueden quedarse. Se recomienda retirarlas cuando están retenidas, salen chuecas, causan dolor o infecciones, o dañan los dientes de al lado. Después de revisarte te decimos si es tu caso.',
  },
  {
    q: '¿Cuánto dura un tratamiento de implantes?',
    a: 'Depende de cada caso. Por lo general el proceso completo toma varios meses, porque el hueso necesita tiempo para unirse al implante antes de colocar la corona. En tu valoración te damos un tiempo estimado: [DURACIÓN TÍPICA EN EL CONSULTORIO].',
  },
];
