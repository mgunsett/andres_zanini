import { Box, Text } from '@chakra-ui/react'

// Rótulo chico en rojo y título grande en naranja, igual en todas las secciones
export default function SectionHeading({ eyebrow, title, ...props }) {
  return (
    <Box data-reveal {...props}>
      <Text fontSize="11px" fontWeight="bold" letterSpacing="0.28em" textTransform="uppercase" color="brand.dorado">
        {eyebrow}
      </Text>
      <Text
        as="h2"
        mt={2}
        fontFamily="heading"
        fontWeight="bold"
        fontSize="clamp(44px, 5.4vw, 84px)"
        lineHeight={0.9}
        textTransform="uppercase"
        color="brand.amber"
      >
        {title}
      </Text>
    </Box>
  )
}
