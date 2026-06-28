export const siteConfig = {
  candidateName: 'Pratyusha',
  productName: 'TaskTrail Campus',
  brandMark: 'PR',
  tagline: 'Submission dashboard with backend storage',
  heroLabel: 'College MERN mini project',
  heroTitle: 'Monitor students, assignments, and submission status on one dashboard.',
  heroCopy:
    'This project combines a React frontend with an Express and MongoDB backend so staff can maintain student records, publish assignments, and track submission progress.',
  theme: {
    primary: '#be123c',
    primaryDark: '#881337',
    accent: '#0f766e',
    ink: '#172033',
    muted: '#5f6f83',
    line: '#d7e0ea',
    surface: '#ffffff',
    soft: '#ecfeff',
    background:
      'radial-gradient(circle at top left, rgba(190, 18, 60, 0.16), transparent 28rem), linear-gradient(180deg, #fff6f8 0%, #fff0f3 100%)',
  },
};

export const themeStyle = {
  '--primary': siteConfig.theme.primary,
  '--primary-dark': siteConfig.theme.primaryDark,
  '--accent': siteConfig.theme.accent,
  '--ink': siteConfig.theme.ink,
  '--muted': siteConfig.theme.muted,
  '--line': siteConfig.theme.line,
  '--surface': siteConfig.theme.surface,
  '--soft': siteConfig.theme.soft,
  '--page-background': siteConfig.theme.background,
};
