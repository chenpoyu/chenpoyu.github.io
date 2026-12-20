// Structured Data (JSON-LD) for SEO
// This file exports schema.org structured data for better search engine understanding

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Poyu Chen',
  alternateName: '陳柏妤',
  jobTitle: 'R&D Manager',
  worksFor: {
    '@type': 'Organization',
    name: 'Keywin',
    alternateName: '奇雲國際股份有限公司'
  },
  description: 'R&D Manager and technical advisor with 13+ years in software engineering and technical leadership, specializing in IoT and connected-vehicle systems, SSO membership platforms and high-traffic e-commerce architecture',
  url: 'https://chenpoyu.github.io/',
  sameAs: [
    'https://github.com/chenpoyu',
    'https://www.cakeresume.com/s--fkE0VpVyvPEpE4luBEqmjw--/poyu.chen'
  ],
  knowsAbout: [
    'Java',
    'Spring Boot',
    '.NET Core',
    'Vue.js',
    'React',
    'PHP',
    'Laravel',
    'System Architecture',
    'Microservices',
    'IoT',
    'Vehicle Networking',
    'E-commerce',
    'SSO',
    'Team Leadership',
    'R&D Management',
    'AI-assisted Development'
  ],
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'National Chung Hsing University',
    department: 'Department of Information Management'
  }
}

export const professionalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Poyu Chen Technical Consulting Services',
  description: 'Professional technical consulting services including system architecture design, full-stack development, and team management',
  provider: {
    '@type': 'Person',
    name: 'Poyu Chen'
  },
  areaServed: 'Taiwan',
  serviceType: [
    'System Architecture Design',
    'Full-Stack Development',
    'Technical Consulting',
    'Team Management',
    'IoT Solutions',
    'E-commerce Development',
    'AI Development Workflow'
  ],
  url: 'https://chenpoyu.github.io/work'
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Poyu Chen',
  alternateName: '陳柏妤',
  url: 'https://chenpoyu.github.io/',
  description: 'Poyu Chen (陳柏妤): R&D Manager and technical advisor sharing systems architecture case studies, consulting services and an AI-assisted development workflow',
  author: {
    '@type': 'Person',
    name: 'Poyu Chen'
  },
  inLanguage: ['zh-TW', 'en']
}

export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url
  }))
})
