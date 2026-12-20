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
  description: 'R&D Manager with 13 years in software engineering and technical leadership: connected-vehicle and IoT systems, multi-brand SSO, high-traffic e-commerce, and bringing AI into the engineering process',
  url: 'https://poyu-chen.pyvot.uk/',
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

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Poyu Chen',
  alternateName: '陳柏妤',
  url: 'https://poyu-chen.pyvot.uk/',
  description: 'Poyu Chen (陳柏妤): R&D Manager. Selected work, an AI-assisted engineering workflow, writing and contact',
  author: {
    '@type': 'Person',
    name: 'Poyu Chen'
  },
  inLanguage: ['zh-TW', 'en']
}
