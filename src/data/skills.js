// Solo herramientas respaldadas por los proyectos publicados o por la experiencia
// declarada en LinkedIn. Cada grupo indica dónde está la evidencia.

export const skillGroups = [
  {
    id: 'data-analytics',
    en: { title: 'Data Analytics', note: 'Used across all ten published projects.' },
    es: { title: 'Data Analytics', note: 'Presente en los diez proyectos publicados.' },
    items: [
      { name: 'Python · pandas', level: 'core' },
      { name: 'Python · numpy', level: 'core' },
      { name: 'SQL · SQLite', level: 'core' },
      { name: 'Excel (advanced)', level: 'core' },
      { name: 'matplotlib', level: 'support' },
      { name: 'Data cleaning & validation', level: 'support' },
    ],
  },
  {
    id: 'business-intelligence',
    en: { title: 'Business Intelligence', note: 'DAX measures and Power Query shipped with the project repositories.' },
    es: { title: 'Business Intelligence', note: 'Medidas DAX y Power Query incluidos en los repositorios de los proyectos.' },
    items: [
      { name: 'Power BI', level: 'core' },
      { name: 'DAX', level: 'core' },
      { name: 'Power Query', level: 'support' },
      { name: 'Executive dashboards', level: 'core' },
      { name: 'KPI design', level: 'core' },
      { name: 'Management reporting', level: 'core' },
    ],
  },
  {
    id: 'marketing-analytics',
    en: { title: 'Marketing Analytics', note: 'From current consulting work and the marketing and funnel projects.' },
    es: { title: 'Marketing Analytics', note: 'De la consultoría actual y los proyectos de marketing y embudo.' },
    items: [
      { name: 'Meta Ads', level: 'core' },
      { name: 'Google Ads', level: 'core' },
      { name: 'CAC · CPL · ROAS', level: 'core' },
      { name: 'Conversion funnels', level: 'core' },
      { name: 'Channel & cohort analysis', level: 'support' },
      { name: 'Unit economics · LTV/CAC', level: 'support' },
    ],
  },
  {
    id: 'operations-analytics',
    en: { title: 'Operations & Planning', note: 'From the planning engineering role and the operations projects.' },
    es: { title: 'Operations & Planning', note: 'Del rol de planeación y los proyectos de operaciones.' },
    items: [
      { name: 'Earned Value Management', level: 'core' },
      { name: 'SPI · CPI · EAC', level: 'core' },
      { name: 'Monte Carlo simulation', level: 'support' },
      { name: 'SPC · Pareto & p-chart', level: 'core' },
      { name: 'Quality indicators', level: 'core' },
    ],
  },
  {
    id: 'automation',
    en: { title: 'Automation & AI', note: 'Demonstrated in the automated reporting pipeline.' },
    es: { title: 'Automation & AI', note: 'Demostrado en el pipeline de reportes automatizados.' },
    items: [
      { name: 'Python reporting pipelines', level: 'core' },
      { name: 'GitHub Actions', level: 'core' },
      { name: 'Automated data-quality checks', level: 'core' },
      { name: 'Git & GitHub', level: 'support' },
      { name: 'AI-assisted analysis', level: 'support' },
    ],
  },
]
