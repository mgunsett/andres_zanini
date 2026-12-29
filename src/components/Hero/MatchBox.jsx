import { Box, Flex, Grid, Image, Text } from '@chakra-ui/react'
import { fs, u } from '../../lib/ui'

// ─── Partidos ────────────────────────────────────────────────────────
// Último resultado y próximo partido, con lo que se carga en /admin. En
// escritorio va debajo de la ficha del hero; en mobile, tablet y celular
// apaisado, en una franja de dos columnas al pie.

function Team({ team }) {
  return (
    <Flex direction="column" align="center" gap="4px" minW={0} textAlign="center">
      {team.shield ? (
        <Image src={team.shield} alt="" boxSize={{ base: '34px', lg: fs(40, 26) }} objectFit="contain" />
      ) : (
        <Grid boxSize={{ base: '34px', lg: fs(40, 26) }} placeItems="center" borderRadius="full" border="1px solid" borderColor="brand.amberLight"
          fontSize="10px" fontWeight="bold" color="brand.amber">
          {team.name.slice(0, 3).toUpperCase()}
        </Grid>
      )}
      <Text w="100%" noOfLines={2} fontSize={{ base: '9px', sm: '10px', lg: fs(11, 9) }} lineHeight={1.2} overflowWrap="normal" textTransform="uppercase" color="brand.gray2">
        {team.name}
      </Text>
    </Flex>
  )
}

function Match({ label, match }) {
  const { home, away, homeScore, awayScore, competition } = match
  const played = homeScore !== null && awayScore !== null
  const details = [match.date, match.stadium].filter(Boolean).join(' · ')

  return (
    <Box as="article" minW={0} borderTop="1px solid" borderColor="brand.amberLight" pt={{ base: '10px', lg: u(10) }}>
      <Flex justify="space-between" gap={2} fontSize="10px" letterSpacing="0.14em" textTransform="uppercase" lineHeight={1.4}>
        <Text as="h2" flexShrink={0} color="brand.dorado" fontWeight="bold">{label}</Text>
        {competition && <Text display={{ base: 'none', sm: '-webkit-box' }} noOfLines={1} color="brand.gray" textAlign="right">{competition}</Text>}
      </Flex>

      <Grid templateColumns="minmax(0, 1fr) auto minmax(0, 1fr)" alignItems="start" columnGap={{ base: 1, sm: 2 }} mt={{ base: '10px', lg: u(10) }}>
        <Team team={home} />
        <Text
          h={{ base: '34px', lg: fs(40, 26) }}
          display="flex"
          alignItems="center"
          fontSize={{ base: '20px', sm: '22px', lg: fs(28, 18) }}
          fontWeight="bold"
          lineHeight={1}
          whiteSpace="nowrap"
          color={played ? 'white' : 'brand.amber'}
          sx={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {played ? `${homeScore} - ${awayScore}` : 'VS'}
        </Text>
        <Team team={away} />
      </Grid>

      {details && (
        <Text mt={{ base: '8px', lg: u(8) }} noOfLines={1} fontSize={{ base: '10px', lg: fs(11, 9) }} letterSpacing="0.04em" textAlign="center" color="brand.gray">
          {details}
        </Text>
      )}
    </Box>
  )
}

export default function MatchBox({ last, next, ...props }) {
  if (!last && !next) return null
  return (
    <Grid
      as="aside"
      aria-label="Partidos"
      templateColumns={last && next ? 'repeat(2, minmax(0, 1fr))' : '1fr'}
      gap="20px"
      px={5}
      pt="4px"
      pb={6}
      {...props}
    >
      {last && <Match label="Último" match={last} />}
      {next && <Match label="Próximo" match={next} />}
    </Grid>
  )
}
