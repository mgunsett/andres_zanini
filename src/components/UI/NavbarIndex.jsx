import { useCallback, useRef, useState } from 'react'
import { Box, Flex, Image, Link, Text } from '@chakra-ui/react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { playerData } from '../../data/playerData'
import useActiveSection from '../../hooks/useActiveSection'
import useOverlay from '../../hooks/useOverlay'
import useScrolled from '../../hooks/useScrolled'
import { EASE, EASE_ARRAY, focusRing, goTo, groupFine, LANDSCAPE } from '../../lib/ui'

// ─── Navbar "Índice a pantalla completa" ─────────────────────────────
// Barra mínima (iniciales + dorsal, Contacto y MENÚ). Arriba de todo y con el
// menú abierto usa mix-blend difference, así se lee sobre cualquier fondo; al
// hacer scroll aparece detrás una capa oscura con blur. El menú abre a pantalla
// completa: links gigantes numerados con la sección activa en contorno,
// contactos abajo y el retrato a la derecha (arriba en mobile).

const MotionBox = motion(Box)

// Con lugar a lo ancho, los links van a la izquierda y el retrato a la derecha
const TWO_COLUMNS = '@media (min-width: 62em), (orientation: landscape) and (max-height: 540px)'

const navLinks = [
  { label: 'Inicio',       href: '#hero' },
  { label: 'Estadísticas', href: '#estadisticas' },
  { label: 'Videos',       href: '#videos' },
  { label: 'Galería',      href: '#galeria' },
  { label: 'Prensa',       href: '#prensa' },
  { label: 'Contacto',     href: '#contact' },
]
const hrefs = navLinks.map((l) => l.href)

const contacts = [
  ...playerData.contact.map((c) => ({ role: c.title, name: c.label, url: c.url })),
  ...playerData.socialMedia
    .filter((s) => s.label === 'Instagram')
    .map((s) => ({ role: s.label, name: s.handle, url: s.url })),
]

const bar = {
  as: 'span',
  position: 'absolute',
  right: 0,
  h: '2px',
  bg: 'currentColor',
  transition: `transform .5s ${EASE}`,
}

export default function NavbarIndex() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(hrefs)
  const scrolled = useScrolled()
  const reduce = useReducedMotion()
  const btnRef = useRef(null)
  const panelRef = useRef(null)
  const close = useCallback(() => setOpen(false), [])
  useOverlay(open, close, panelRef, btnRef)

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    // espera a que se libere el scroll antes de desplazar
    setTimeout(() => goTo(href), reduce ? 0 : 60)
  }

  const t = (delay = 0, duration = 0.8) => (reduce ? { duration: 0 } : { duration, ease: EASE_ARRAY, delay })

  return (
    <>
      {/* Va aparte del header: con mix-blend en el mismo elemento el blur no se vería */}
      <Box
        aria-hidden="true"
        position="fixed"
        inset="0 0 auto 0"
        zIndex={998}
        h={{ base: '64px', lg: '68px' }}
        pointerEvents="none"
        bg="rgba(11, 8, 9, 0.55)"
        borderBottom="1px solid"
        borderColor="brand.amberLight"
        opacity={scrolled ? 1 : 0}
        transition={`opacity .35s ${EASE}`}
        sx={{ backdropFilter: 'blur(14px) saturate(1.2)', WebkitBackdropFilter: 'blur(14px) saturate(1.2)' }}
      />

      <Flex
        as="header"
        position="fixed"
        inset="0 0 auto 0"
        zIndex={1000}
        align="center"
        justify="space-between"
        px={{ base: 5, lg: 12 }}
        py={{ base: '10px', lg: '12px' }}
        color="white"
        pointerEvents="none"
        sx={{ mixBlendMode: scrolled && !open ? 'normal' : 'difference', '& > *': { pointerEvents: 'auto' } }}
      >
        <Link
          href="#hero"
          onClick={(e) => go(e, '#hero')}
          aria-label={`Inicio · ${playerData.shortName}`}
          fontWeight="bold"
          fontSize="24px"
          letterSpacing="0.04em"
          _hover={{ textDecoration: 'none' }}
          _focusVisible={focusRing}
        >
          {playerData.initials}_{playerData.number}
        </Link>
        <Flex align="center" gap="26px">
          <Link
            href="#contact"
            onClick={(e) => go(e, '#contact')}
            display={{ base: 'none', lg: 'block' }}
            fontSize="11px"
            fontWeight="medium"
            letterSpacing="0.2em"
            textTransform="uppercase"
            _hover={{ textDecoration: 'none' }}
            _focusVisible={focusRing}
          >
            Contacto
          </Link>
          <Flex
            as="button"
            type="button"
            ref={btnRef}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-indice"
            align="center"
            gap="12px"
            minH="44px"
            fontSize="11px"
            fontWeight="bold"
            letterSpacing="0.24em"
            textTransform="uppercase"
            _focusVisible={focusRing}
          >
            <Box as="span" aria-hidden="true" position="relative" w="30px" h="12px">
              <Box {...bar} left={0} top={0} transform={open ? 'translateY(5px) rotate(45deg)' : 'none'} />
              <Box {...bar} left={open ? 0 : '10px'} bottom={0} transform={open ? 'translateY(-5px) rotate(-45deg)' : 'none'} />
            </Box>
            {open ? 'Cerrar' : 'Menú'}
          </Flex>
        </Flex>
      </Flex>

      <AnimatePresence>
        {open && (
          <MotionBox
            id="menu-indice"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            data-lenis-prevent
            position="fixed"
            inset={0}
            zIndex={999}
            display="grid"
            overflow="hidden"
            bg="brand.brown"
            sx={{
              gridTemplateColumns: '1fr',
              gridTemplateRows: 'auto 1fr',
              [TWO_COLUMNS]: {
                gridTemplateColumns: '1.25fr 1fr',
                gridTemplateRows: 'minmax(0, 1fr)',
              },
            }}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: t(0, 0.35) }}
          >
            {/* Cortina naranja que barre la pantalla al abrir */}
            <MotionBox
              position="absolute"
              inset={0}
              zIndex={3}
              bg="brand.amber"
              pointerEvents="none"
              initial={{ y: '-100%' }}
              animate={{ y: '100%' }}
              transition={t(0.05, 0.7)}
            />

            <Flex
              as="nav"
              aria-label="Principal"
              direction="column"
              position="relative"
              minH={0}
              overflowY="auto"
              pt={{ base: '22px', lg: '90px' }}
              pb={{ base: '30px', lg: '40px' }}
              px={{ base: 5, lg: 12 }}
              sx={{ [LANDSCAPE]: { paddingTop: '64px', paddingBottom: '20px' } }}
            >
              <Box my={{ base: 0, lg: 'auto' }}>
                {navLinks.map((l, i) => {
                  const on = active === l.href
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={(e) => go(e, l.href)}
                      aria-current={on ? 'true' : undefined}
                      display="flex"
                      alignItems="baseline"
                      gap={{ base: '14px', lg: '22px' }}
                      overflow="hidden"
                      fontWeight="bold"
                      textTransform="uppercase"
                      lineHeight={1.06}
                      fontSize={{ base: 'min(11vw, 7.2vh)', lg: 'clamp(40px, min(5.6vw, 10vh), 92px)' }}
                      _hover={{ textDecoration: 'none' }}
                      _focusVisible={{ ...focusRing, outlineOffset: '-2px' }}
                      data-group
                      sx={{ [LANDSCAPE]: { fontSize: '10vh' } }}
                    >
                      <MotionBox
                        as="small"
                        w="28px"
                        flexShrink={0}
                        fontSize="12px"
                        letterSpacing="0.16em"
                        fontWeight="medium"
                        color="brand.dorado"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={t(0.35, 0.6)}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </MotionBox>
                      <MotionBox
                        as="span"
                        display="inline-block"
                        color={on ? 'transparent' : 'brand.amber'}
                        sx={on
                          ? { WebkitTextStroke: '1.5px var(--chakra-colors-brand-amber)' }
                          : { transition: 'color .3s', ...groupFine({ color: 'brand.dorado' }) }}
                        initial={{ y: '105%' }}
                        animate={{ y: 0 }}
                        transition={t(0.25 + i * 0.05)}
                      >
                        {l.label}
                      </MotionBox>
                    </Link>
                  )
                })}

                <MotionBox
                  mt={{ base: '22px', lg: '34px' }}
                  display="flex"
                  flexWrap="wrap"
                  gap="14px 28px"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={t(0.6, 0.6)}
                >
                  {contacts.map((c) => (
                    <Box key={c.url}>
                      <Text fontSize="9px" letterSpacing="0.24em" textTransform="uppercase" color="brand.gray" mb="4px">
                        {c.role}
                      </Text>
                      <Link href={c.url} isExternal fontSize="12px" fontWeight="bold" letterSpacing="0.08em" color="brand.amber" _focusVisible={focusRing}>
                        {c.name}
                      </Link>
                    </Box>
                  ))}
                </MotionBox>
              </Box>
            </Flex>

            <Box position="relative" overflow="hidden" bg="brand.dark" order={-1} h="30vh" minH="190px"
              sx={{ [TWO_COLUMNS]: { order: 0, height: 'auto', minHeight: 0 } }}>
              <MotionBox
                as="img"
                src={playerData.menuPortrait}
                alt={playerData.menuPortraitAlt}
                position="absolute"
                inset={0}
                w="100%"
                h="100%"
                objectFit="cover"
                objectPosition="50% 20%"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={t(0, 1.4)}
              />
              <Box position="absolute" inset={0} bgGradient="linear(to-t, rgba(11,8,9,0.9) 0%, transparent 45%)" />
              <Flex
                position="absolute"
                left={{ base: 5, lg: 8 }}
                right={{ base: 5, lg: 8 }}
                bottom={{ base: 4, lg: '30px' }}
                color="white"
                align="flex-end"
                justify="space-between"
              >
                <Box>
                  <Text fontSize="11px" letterSpacing="0.24em" textTransform="uppercase" opacity={0.8}>
                    {playerData.position} · #{playerData.number}
                  </Text>
                  <Text fontWeight="bold" textTransform="uppercase" lineHeight={0.95} fontSize={{ base: '34px', lg: '56px' }}>
                    {playerData.name}<br />{playerData.fullName}
                  </Text>
                </Box>
                <Image src={playerData.logoCurrentClub} alt={playerData.currentClub} h={{ base: '40px', lg: '64px' }} />
              </Flex>
            </Box>
          </MotionBox>
        )}
      </AnimatePresence>
    </>
  )
}
