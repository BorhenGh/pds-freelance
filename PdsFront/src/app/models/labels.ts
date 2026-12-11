/** French display labels for the enum values stored by the API (domain, technology, experience, work type). */
const LABELS: Record<string, string> = {
  DEVELOPPEMENT_LOGICIEL: 'Développement logiciel',
  CONCEPTION_GRAPHIQUE: 'Conception graphique',
  REDACTION_ET_EDITION: 'Rédaction et édition',
  MARKETING_NUMERIQUE: 'Marketing numérique',
  TRADUCTION_ET_LOCALISATION: 'Traduction et localisation',
  CONSULTING_ET_GESTION_DE_PROJET: 'Consulting et gestion de projet',
  VIDEO_ET_ANIMATION: 'Vidéo et animation',
  CONCEPTION_DE_BASES_DE_DONNEES: 'Bases de données',
  SERVICES_INFORMATIQUES: 'Services informatiques',
  SCIENCES_DES_DONNEES_ET_INTELLIGENCE_ARTIFICIELLE: 'Data et IA',
  ONE_TO_TWO_YEARS: '1 à 2 ans',
  TWO_TO_THREE_YEARS: '2 à 3 ans',
  THREE_TO_SIX_YEARS: '3 à 6 ans',
  SIX_MORE_YEARS: 'Plus de 6 ans',
  FULL_TIME: 'Temps plein',
  PART_TIME: 'Temps partiel',
  CONTRACT: 'Contrat',
  FREELANCE: 'Freelance',
  INTERNSHIP: 'Stage',
  TEMPORARY: 'Temporaire',
  C_PLUS_PLUS: 'C++',
  HTML_CSS: 'HTML/CSS',
  NODE_JS: 'Node.js',
  JAVASCRIPT: 'JavaScript',
  IOS: 'iOS',
  SEO: 'SEO',
  EN_COURS: 'En cours',
};

export function label(value?: string | null): string {
  if (!value) return '';
  return LABELS[value] ?? value.charAt(0) + value.slice(1).toLowerCase().replace(/_/g, ' ');
}
