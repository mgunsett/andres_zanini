// Pasa el documento de Firestore (el que guarda /admin) al formato de la landing
export function docToMatch(data) {
  if (!data.home_team || !data.away_team) return null
  return {
    home:      { name: data.home_team, shield: data.home_shield || null },
    away:      { name: data.away_team, shield: data.away_shield || null },
    homeScore: data.home_score ?? null,
    awayScore: data.away_score ?? null,
    date:      data.match_date,
    stadium:   data.stadium || '',
    competition: data.competition || '',
  }
}

// Sin datos cargados no se muestra nada: nunca partidos de ejemplo
export const defaultMatches = { last: null, next: null }
