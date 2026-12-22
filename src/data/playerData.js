import { FaInstagram, FaEnvelope } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { IoMdStats } from 'react-icons/io'

//Hero
import polaco1 from '@assets/polaco1.webp'

import argentina from '@assets/argentina.webp'
import escudo_serena from '@assets/escudo_serena.webp'
//Escudos trayectoria
import escudoAcassuso from '@assets/escudos/escudo_acassuso.webp'
import escudoChacarita from '@assets/escudos/escudo_chacarita.webp'
import escudoGuemes from '@assets/escudos/escudo_guemes.webp'
import escudoLigadequito from '@assets/escudos/escudo_ligadequito.webp'
import escudoTigre from '@assets/escudos/escudo_tigre.webp'
//Gallery
import image1 from '@assets/gallery/image1.webp'
import image2 from '@assets/gallery/image2.webp'
import image3 from '@assets/gallery/image3.webp'
import image4 from '@assets/gallery/image4.webp'
import image5 from '@assets/gallery/image5.webp'
import image6 from '@assets/gallery/image6.webp'
import image7 from '@assets/gallery/image7.webp'
import image8 from '@assets/gallery/image8.webp'
import image9 from '@assets/gallery/image9.webp'
import image10 from '@assets/gallery/image10.webp'
import image11 from '@assets/gallery/image11.webp'
import image12 from '@assets/gallery/image12.webp'
import image13 from '@assets/gallery/image13.webp'
import image14 from '@assets/gallery/image14.webp'
import image15 from '@assets/gallery/image15.webp'
import image16 from '@assets/gallery/image16.webp'
import image17 from '@assets/gallery/image17.webp'
import image18 from '@assets/gallery/image18.webp'
import image19 from '@assets/gallery/image19.webp'
import image20 from '@assets/gallery/image20.webp'
import zanini3 from '@assets/zanini3.webp'
//Prensa
import espn from '@assets/logos/espn.webp'
import enCancha from '@assets/logos/encancha.svg'
import expreso from '@assets/logos/expreso.svg'
//Redes
import transfermkt from '@assets/contact2.svg'
import ledsports from '@assets/contact3.webp'
import moon from '@assets/contact4.webp'


const name = 'Andrés'
const fullName = 'Zanini'
const shortName = `${name} ${fullName}`

// La edad se calcula sola a partir de la fecha de nacimiento
const birthISO = '1997-01-18'
function ageFrom(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  const now = new Date()
  const hadBirthday = now.getMonth() + 1 > m || (now.getMonth() + 1 === m && now.getDate() >= d)
  return now.getFullYear() - y - (hadBirthday ? 0 : 1)
}

export const playerData = {
  name,
  fullName,
  initials: `${name[0]}${fullName[0]}`,
  displayName: shortName,
  shortName,
  number: 2,
  position: 'Defensor central',
  positionShort: 'DC',
  nationality: 'Argentina',
  nationalityFlag: argentina,
  age: ageFrom(birthISO),
  height: '1.88 m',
  weight: '80 kg',
  foot: 'Derecho',
  birthDate: '18 / 01 / 1997',
  birthPlace: 'Buenos Aires, Argentina',
  currentClub: 'Deportes La Serena',
  logoCurrentClub: escudo_serena,
  image: polaco1,
  imageAlt: `${shortName} le pega a la pelota con la camiseta de Deportes La Serena`,

  // Retrato del menú a pantalla completa
  menuPortrait: image5,
  menuPortraitAlt: `${shortName} de brazos cruzados con la camiseta de Deportes La Serena`,

  // Radar de atributos (0 a 100)
  stats: [
    { label: 'Velocidad',       value: 90 },
    { label: 'Juego aéreo',     value: 92 },
    { label: 'Intercepciones',  value: 85 },
    { label: 'Pases',           value: 86 },
    { label: 'Presión alta',    value: 87 },
    { label: 'Visión de juego', value: 89 },
  ],

  // Se muestran si todavía no hay totales de API-Football (ver useSeasonStats)
  seasonLabel: 'Temporada 2025 / 2026',
  seasonStats: [
    { label: 'Partidos',        value: 45 },
    { label: 'Duelos ganados',  value: 150, highlight: true },
    { label: 'Recuperaciones',  value: 95 },
    { label: 'Pases completos', value: 922 },
    { label: 'Minutos',         value: "2.775'" },
    { label: 'Valoración',      value: 8.4 },
  ],

  clubs: [
    {
      name:    'Deportes La Serena',
      country: 'Chile',
      years:   '2025 — Actualidad',
      logo:    escudo_serena,
      titles:  [],
      info:    '',
    },
    {
      name:    'Liga de Quito',
      country: 'Ecuador',
      years:   '2024 — 2025',
      logo:    escudoLigadequito,
      titles:  ['Serie A de Ecuador 2024'],
      info:    'Préstamo',
    },
    {
      name:    'Chacarita Juniors',
      country: 'Argentina',
      years:   '2023 — 2024',
      logo:    escudoChacarita,
      titles:  [],
      info:    'Préstamo',
    },
    {
      name:    'C.A. Güemes',
      country: 'Argentina',
      years:   '2022 — 2023',
      logo:    escudoGuemes,
      titles:  [],
      info:    'Préstamo',
    },
    {
      name:    'Acassuso',
      country: 'Argentina',
      years:   '2018 — 2024',
      logo:    escudoAcassuso,
      titles:  [],
      info:    '',
    },
    {
      name:    'C.A. Tigre',
      country: 'Argentina',
      years:   '2017',
      logo:    escudoTigre,
      titles:  [],
      info:    'Inferiores y Reserva',
    },

  ],

  // Uno por columna, del más reciente al más viejo. `year` es el número gigante.
  videos: [
    {
      id: 'v1',
      instagramId: 'DJ211zuqe19',
      title: "Gol vs Dep. Iquique '25",
      year: '25',
      league: 'Primera División · Chile',
      club: 'Deportes La Serena',
      clubLogo: escudo_serena,
      cover: image2,
    },
    {
      id: 'v2',
      instagramId: 'DTIuYwdkQPL',
      title: "Jugadas destacadas '25",
      year: '25',
      league: 'Primera División · Chile',
      club: 'Deportes La Serena',
      clubLogo: escudo_serena,
      cover: image9,
    },
    {
      id: 'v3',
      instagramId: 'C1iPcg_rJB0',
      title: "Asistencias y juego '23",
      year: '23',
      league: 'Primera Nacional · Argentina',
      club: 'Chacarita Juniors',
      clubLogo: escudoChacarita,
      cover: zanini3,
    },
  ],

  // `club` agrupa el conteo que va debajo de los carriles
  gallery: [
    { id: 11, src: image11, club: 'La Serena', alt: `${shortName} hace un corazón con las manos y remata, en un montaje de dos fotos` },
    { id: 1, src: image1, club: 'La Serena', alt: `${shortName} le pega a la pelota con la camiseta granate` },
    { id: 7, src: image7, club: 'La Serena', alt: `${shortName} besa la pelota mirando a cámara` },
    { id: 2, src: image2, club: 'La Serena', alt: `${shortName} conduce la pelota con La Serena` },
    { id: 12, src: image12, club: 'Liga de Quito', alt: `${shortName} posa con el trofeo de campeón y la bandera argentina` },
    { id: 10, src: image10, club: 'La Serena', alt: `${shortName} festeja con sus compañeros, con la pelota bajo la camiseta` },
    { id: 6, src: image6, club: 'La Serena', alt: `${shortName} de espaldas, con el 2 de La Serena` },
    { id: 8, src: image8, club: 'La Serena', alt: `${shortName} da indicaciones con la pelota en los pies` },
    { id: 3, src: image3, club: 'La Serena', alt: `Retrato de ${shortName} con la camiseta granate en el estadio` },
    { id: 17, src: image17, club: 'Liga de Quito', alt: `${shortName} controla la pelota con Liga de Quito` },
    { id: 9, src: image9, club: 'La Serena', alt: `${shortName} sale jugando ante un rival` },
    { id: 5, src: image5, club: 'La Serena', alt: `Retrato de ${shortName} de brazos cruzados` },
    { id: 4, src: image4, club: 'La Serena', alt: `${shortName} trota en un entrenamiento` },
    { id: 16, src: image16, club: 'Liga de Quito', alt: `${shortName} avanza con la pelota con Liga de Quito` },
    { id: 18, src: image18, club: 'Liga de Quito', alt: `${shortName} le pega a la pelota con la camiseta blanca de Liga de Quito` },
    { id: 13, src: image13, club: 'Liga de Quito', alt: `${shortName} da un pase largo con la camiseta azul de Liga de Quito` },
    { id: 15, src: image15, club: 'Liga de Quito', alt: `${shortName} sale a la cancha con el equipo` },
    { id: 14, src: image14, club: 'Liga de Quito', alt: `${shortName} en la entrada en calor con un compañero` },
    { id: 19, src: image19, club: 'Liga de Quito', alt: `${shortName} con dos compañeros y sus placas ilustradas` },
    { id: 20, src: image20, club: 'Liga de Quito', alt: `${shortName} muestra su placa ilustrada` },
  ],

  press: [
    {
      outlet: 'ESPN',
      logo: espn,
      date: 'Febrero 2024',
      title: 'Andrés Zanini, en la Liga de Quito: "Estar acá es un sueño"',
      url: 'https://espndeportes.espn.com/futbol/ecuador/nota/_/id/13180492/andres-zanini-la-liga-de-quito-estar-aca-es-un-sueno-ecuador-futbol',
    },
    {
      outlet: 'En Cancha',
      logo: enCancha,
      date: 'Enero 2025',
      title: 'De campeón a campeón: Deportes La Serena fichó al central argentino Andrés Zanini de Liga de Quito',
      url: 'https://www.encancha.cl/futbol-chileno/primera/2025/01/14/de-campeon-a-campeon-deportes-la-serena-ficho-al-central-argentino-andres-zanini-de-liga-de-quito/',
    },
    {
      outlet: 'Expreso',
      logo: expreso,
      date: 'Febrero 2024',
      title: 'Andrés Zanini cumple un sueño en Liga de Quito',
      url: 'https://www.expreso.ec/deportes/andres-zanini-cumple-sueno-liga-quito-189405.html',
    },
  ],

  socialMedia: [
    {
      label: 'Instagram',
      icon: FaInstagram,
      iconBg: FaInstagram,
      handle: '@andrees_zani',
      url: 'https://www.instagram.com/andrees_zani/',
      hoverColor: '#E1306C',
      hoverGradient: 'insta-gradient',
    },
    {
      label: 'Transfermarkt',
      image: transfermkt,
      iconBg: IoMdStats,
      handle: '/andres-zanini',
      url: 'https://www.transfermarkt.com.ar/andres-zanini/profil/spieler/504397',
      hoverColor: '#2e73f2',
    },
  ],

  contact: [
    {
      title:      'Representante deportivo',
      label:      'Moon Sports Group',
      scope:      'Clubes y transferencias',
      image:       moon,
      handle:     '@moonsportsgroup_',
      url:        'https://www.instagram.com/moonsportsgroup_/',
      hoverColor: 'rgba(139,69,19,0.18)',
    },
    {
      title:      'Contacto de marketing',
      label:      'LED Sports Marketing',
      scope:      'Marcas y acciones comerciales',
      image:       ledsports,
      handle:     '@_ledsports',
      url:        'https://www.instagram.com/_ledsports/',
      hoverColor: 'rgba(212,168,75,0.18)',
    },
  ],
}
