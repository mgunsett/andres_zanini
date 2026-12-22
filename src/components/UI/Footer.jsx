import { Box, Flex, Grid, Image, Link, Text } from '@chakra-ui/react'
import { FiArrowUp } from 'react-icons/fi'
import logoSportfolio from '@assets/logo_sportfolio.webp'
import { playerData } from '../../data/playerData'
import { EASE, fine, focusRing, goTo } from '../../lib/ui'

// ─── Footer "Escudos" ────────────────────────────────────────────────
// Una fila con los escudos de su carrera (el actual en color y subrayado) y
// abajo las iniciales, el copyright, el crédito y el botón para volver arriba.

function Crest({ club, current }) {
  return (
    <Box
      as="li"
      position="relative"
      listStyleType="none"
      sx={{
        img: {
          filter: current ? 'none' : 'grayscale(1) brightness(1.2)',
          opacity: current ? 1 : 0.55,
          transition: `opacity .35s ${EASE}, transform .35s ${EASE}`,
        },
        ...fine({
          '&:hover img': { filter: 'none', opacity: 1, transform: 'translateY(-3px)' },
          '&:hover .tip': { opacity: 1 },
        }),
      }}
      _after={current ? { content: '""', position: 'absolute', left: '20%', right: '20%', bottom: '-12px', h: '2px', bg: 'brand.amber' } : undefined}
    >
      <Image src={club.logo} alt={club.name} loading="lazy" boxSize={{ base: '34px', lg: 'clamp(36px, 3.6vw, 54px)' }} objectFit="contain" />
      <Text
        as="span"
        className="tip"
        aria-hidden="true"
        display={{ base: 'none', lg: 'block' }}
        position="absolute"
        bottom="calc(100% + 10px)"
        left="50%"
        transform="translateX(-50%)"
        whiteSpace="nowrap"
        px={2}
        py="5px"
        fontSize="10px"
        letterSpacing="0.16em"
        textTransform="uppercase"
        bg="brand.amber"
        color="brand.onAmber"
        opacity={0}
        pointerEvents="none"
        transition={`opacity .25s ${EASE}`}
      >
        {club.name} · {club.years}
      </Text>
    </Box>
  )
}

export default function Footer() {
  const toTop = (e) => { e.preventDefault(); goTo('#hero') }

  return (
    <Box as="footer" bg="brand.brown" borderTop="1px solid" borderColor="brand.amberLight">
      <Flex
        as="ul"
        aria-label="Clubes de su carrera"
        align="center"
        justify="center"
        wrap="wrap"
        gap={{ base: 4, lg: 'clamp(18px, 3.4vw, 56px)' }}
        px={{ base: 4, lg: '60px' }}
        py={{ base: '28px', lg: '46px' }}
        borderBottom="1px solid"
        borderColor="brand.amberLight"
      >
        {playerData.clubs.map((club, i) => <Crest key={club.name} club={club} current={i === 0} />)}
      </Flex>

      <Grid
        templateColumns={{ base: '1fr', lg: '1fr auto 1fr' }}
        alignItems="center"
        gap={{ base: '18px', lg: 6 }}
        px={{ base: 5, lg: '60px' }}
        py={{ base: '26px', lg: '30px' }}
      >
        <Link href="#hero" onClick={toTop} aria-label="Volver al inicio" justifySelf="start" fontWeight="bold" fontSize="32px" lineHeight={1.1}
          letterSpacing="0.08em" color="brand.amber" _hover={{ textDecoration: 'none' }} _focusVisible={focusRing}>
          {playerData.initials}<Box as="span" color="brand.dorado">_</Box>
        </Link>

        <Text fontSize="12px" letterSpacing="0.12em" textTransform="uppercase" color="brand.gray" textAlign={{ base: 'left', lg: 'center' }}>
          © {new Date().getFullYear()} {playerData.shortName} · Todos los derechos reservados
        </Text>

        <Flex align="center" justify={{ base: 'space-between', lg: 'flex-end' }} gap="22px">
          {/* Crédito del desarrollador */}
          <Box fontSize="12px" letterSpacing="0.05em" textTransform="uppercase" color="whiteAlpha.600">
            Desarrollo Web
            <Link href="https://matiasgunsett.netlify.app/sportfolio" isExternal aria-label="Sportfolio Web" display="block" _focusVisible={focusRing}>
              <Image src={logoSportfolio} alt="Sportfolio Web" loading="lazy" w="85px" h="auto" pt="4px" mx="2px" />
            </Link>
          </Box>
          <Grid as="button" type="button" onClick={toTop} aria-label="Volver arriba" boxSize="46px" placeItems="center" borderRadius="full"
            border="1.5px solid" borderColor="brand.amber" color="brand.amber" fontSize="18px" transition={`transform .3s ${EASE}`}
            _focusVisible={focusRing} sx={fine({ '&:hover': { transform: 'translateY(-4px)' } })}>
            <FiArrowUp />
          </Grid>
        </Flex>
      </Grid>
    </Box>
  )
}
