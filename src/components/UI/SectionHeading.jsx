import { Box, Text } from '@chakra-ui/react'
import { fs, u } from '../../lib/ui'

// Rótulo chico en rojo y título grande en naranja, igual en todas las secciones
export default function SectionHeading({ eyebrow, title, ...props }) {
  return (
    <Box data-reveal {...props}>
      <Text fontSize={{ base: '11px', lg: fs(12) }} fontWeight="bold" letterSpacing="0.28em" textTransform="uppercase" color="brand.dorado">
        {eyebrow}
      </Text>
      <Text
        as="h2"
        mt={{ base: 2, lg: u(8) }}
        fontFamily="heading"
        fontWeight="bold"
        fontSize={{ base: 'clamp(44px, 5.4vw, 84px)', lg: u(78) }}
        lineHeight={0.9}
        textTransform="uppercase"
        color="brand.amber"
      >
        {title}
      </Text>
    </Box>
  )
}
