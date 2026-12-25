// 新版三頁網站（首頁、代表案例、關於）的文案
export default {
  nav: {
    home: 'Home',
    cases: 'Selected Work',
    about: 'About',
    blog: 'Blog',
    contact: 'Contact',
  },
  role: 'R&D Manager',
  homePage: {
    hero: {
      eyebrow: 'R&D Manager',
      lead: 'Thirteen years of making complex systems stable and getting teams on track. Lately focused on bringing AI into the engineering process.',
      note: 'R&D Manager at Keywin, leading R&D and technical architecture for IoT, AI and enterprise products.',
      ctaCases: 'See selected work',
      ctaBlog: 'Read my writing',
    },
    stats: [
      {
        value: '13 yrs',
        label: 'Software engineering and leadership',
      },
      {
        value: '40',
        label: 'People in the largest team I led',
      },
      {
        value: '10,000s',
        label: 'Vehicles connected at once',
      },
      {
        value: '22M+',
        label: 'Records migrated in batches',
      },
    ],
    highlights: {
      eyebrow: 'Selected Work',
      title: 'What I have built',
      subtitle: 'Clients are anonymized. All numbers come from real projects.',
      more: 'See the full case studies',
      items: [
        {
          id: 'iot',
          kicker: 'Connected vehicles',
          title: 'Automaker connected-vehicle platform',
          metric: 'Tens of thousands of vehicles online at once',
          description:
            'Separated device intake, workflow orchestration and storage so alerts and remote services stay stable under high concurrency.',
        },
        {
          id: 'identity',
          kicker: 'Identity',
          title: 'Multi-brand membership and SSO',
          metric: 'One identity across many brands',
          description:
            'Unified JWT validation and member data flow, so a new brand no longer needs its own sync mechanism.',
        },
        {
          id: 'modernization',
          kicker: 'IoT modernization',
          title: 'Modernizing a live IoT system',
          metric: '22M+ records · 53 tables',
          description:
            'Mapped the existing system and site differences first, then cut over in batches, delaying the release when the data was not ready.',
        },
        {
          id: 'workflow',
          kicker: 'AI engineering',
          title: 'Bringing AI into the R&D process',
          metric: '2,995 tests in a single CI run',
          description:
            'Separate AIs design, build and review; people approve the key stages; tests and deployment evidence decide what ships.',
        },
      ],
    },
    approach: {
      eyebrow: 'How I Work',
      title: 'How I work',
      more: 'See how I build with AI',
      items: [
        {
          title: 'Define the problem before the technology',
          description:
            'Be clear about what we are solving, where the boundaries are and where the risk comes from, so the team does not rework in a fog.',
        },
        {
          title: 'Build structure, not just features',
          description:
            'Architecture, data flow, ownership and running costs are designed together, so stability and room to grow are there from day one.',
        },
        {
          title: 'Evidence defines "done"',
          description:
            'Written code is not shippable code. Tests, deployments and real-world behaviour are the standard for delivery.',
        },
      ],
    },
    writing: {
      eyebrow: 'Writing',
      title: 'Latest posts',
      subtitle: 'Notes on engineering and leadership, about once a week (in Chinese).',
      more: 'Go to the blog',
      unavailable: 'The post list could not be loaded. You can read everything on the blog.',
    },
    closing: {
      title: 'Want to talk tech or work together?',
      text: 'I am happy to exchange ideas and discuss collaboration, and I reply as soon as I can.',
      cta: 'Get in touch',
    },
  },
  casesPage: {
    head: {
      eyebrow: 'Selected Work',
      title: 'Selected work',
      subtitle:
        'Connected vehicles, identity, e-commerce, IoT and AI engineering. Clients are anonymized; all numbers come from real projects.',
    },
    labels: {
      situation: 'Situation',
      approach: 'What I did',
      result: 'Result',
    },
    items: [
      {
        id: 'iot',
        kicker: 'Connected vehicles / IoT',
        title: 'Automaker connected-vehicle platform',
        metric: {
          value: '10,000s',
          label: 'vehicles connected at once',
        },
        situation:
          'Device status, alerts, history and operations were tangled together, and every fix made it messier.',
        approach:
          'Split device intake, APIs, workflow orchestration and storage into separate layers, and kept live state, master data and history in different stores.',
        result:
          'Clear event paths. New device types or notification rules no longer require rewriting the whole data flow.',
      },
      {
        id: 'identity',
        kicker: 'Membership / SSO',
        title: 'Multi-brand membership and SSO',
        metric: {
          value: 'Cross-brand',
          label: 'one identity and one points system',
        },
        situation:
          'Member data was scattered across brands, each with its own permission rules and token flow.',
        approach:
          'Validated JWTs once at the gateway, kept sign-in state in Redis, and built cross-brand sign-in on a single validation model.',
        result:
          'A consistent sign-in experience. New brands and services reuse the same identity model.',
      },
      {
        id: 'commerce',
        kicker: 'E-commerce / retail',
        title: 'Retail commerce and order platform',
        metric: {
          value: '-60%',
          label: 'page load time',
        },
        situation: 'During campaigns, traffic spiked and order and inventory sync broke first.',
        approach:
          'Used a CDN and Redis caching to absorb traffic, separated orders, inventory and batch jobs, and synced inventory in real time to prevent overselling.',
        result: 'Stable at peak, with page load time cut by 60%.',
      },
      {
        id: 'modernization',
        kicker: 'IoT modernization',
        title: 'Modernizing a live IoT system',
        status: 'Phase 1 live',
        metric: {
          value: '22M+',
          label: 'records migrated · 53 tables',
        },
        situation:
          'The old system had run for years with different settings at every customer site, and it could not simply be switched off.',
        approach:
          'Mapped the existing system and site differences first, then planned batched cutovers with data validation.',
        result:
          'When the data import showed problems, the release waited until they were fixed instead of forcing the date.',
      },
      {
        id: 'cloudEdge',
        kicker: 'Cloud + edge IoT',
        title: 'Cloud and edge-device IoT platform',
        status: 'MVP in progress',
        metric: {
          value: '2,995',
          label: 'tests passing in a single CI run',
        },
        situation:
          'A new product spanning cloud services and on-site devices, where responsibilities had to be clear from the start.',
        approach:
          'Designed requirements, cloud/edge responsibilities, CI/CD and SIT/UAT environments together.',
        result:
          'Automatic deployment to SIT and human approval for UAT; every delivery comes with test evidence.',
      },
    ],
    workflow: {
      eyebrow: 'AI Workflow',
      title: 'How I build with AI',
      subtitle:
        'Separate AIs design, build and review. Two human gates need my approval before work moves on. The higher the risk, the more gates.',
      gate: 'Human gate · moves on only after I approve',
      steps: [
        {
          title: 'Assess',
          summary:
            'Requirements, existing systems, sites and constraints. New products start with boundaries; existing systems start with code, data and logs.',
        },
        {
          title: 'Design and spec',
          summary:
            'Work through options with AI and write a SPEC: flows, responsibilities and acceptance criteria.',
        },
        {
          title: 'Cross-review',
          summary:
            'A different AI reviews the design independently; findings go back for revision and another review.',
          gate: true,
        },
        {
          title: 'Plan',
          summary:
            'Break the work into verifiable phases and tasks, with dependencies and test requirements.',
        },
        {
          title: 'Build and test',
          summary:
            'A coding agent implements the plan, with TDD for some features, plus unit, integration, E2E and regression tests.',
        },
        {
          title: 'Evidence review',
          summary:
            'Check test reports, Git scope, logs and open items, each marked PASS / FAIL / BLOCKED.',
          gate: true,
        },
        {
          title: 'Release and verify',
          summary:
            'Deploy within the approved scope, then confirm devices, data and business functions in the real environment.',
        },
      ],
    },
    shipped: {
      eyebrow: 'Shipped Work',
      title: 'Shipped work',
      subtitle:
        'Education products, interactive games, event systems and this website.',
      live: 'Live',
      visit: 'Open project',
      aiRole: 'How AI was used',
      groups: {
        educationalWebsites: {
          title: 'Education and Cognitive Training Products',
          items: [
            {
              title: 'Kids Playground (Age 2-6)',
              description:
                'A suite of 9 interactive learning games for young children, including color matching, animal cards, number balloons, and achievement mechanics.',
              tags: ['React 19', 'Vite', 'Canvas', 'Web Audio API', 'Web Speech API'],
              image: 'https://poyu-chen.pyvot.uk/games-kids-playground/og-image.png',
              url: 'https://poyu-chen.pyvot.uk/games-kids-playground/',
              status: 'live',
            },
            {
              title: 'SilverVibe — Senior Cognitive Training Platform',
              description:
                'A cognitive training platform for older adults featuring 16 games, voice support, and accessibility-conscious interaction patterns.',
              tags: ['React 19', 'Vite', 'SCSS', 'Web Speech API', 'Web Audio API', 'WCAG 2.1 AA'],
              image: 'https://poyu-chen.pyvot.uk/games-sliver-vibe/og-banner.svg',
              url: 'https://poyu-chen.pyvot.uk/games-sliver-vibe/',
              status: 'live',
            },
          ],
        },
        games: {
          title: 'Interactive Games and Theme Projects',
          items: [
            {
              title: 'Merry Christmas Gift Party 2026',
              description:
                'An offline, host-run show system for a company Christmas lunch. The host drives the event from a control console while the projector screen stays in sync across nine scenes, from an animated opening, bingo draws and quiz games to lucky-bag reveals, with offline operation, refresh recovery and an emergency stop as on-site fallbacks.',
              tags: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'GSAP', 'Canvas', 'Web Audio API', 'Playwright'],
              image: '/images/projects/christmas-2026.jpg',
              url: 'https://poyu-chen.pyvot.uk/ChristmasParty/',
              status: 'live',
            },
            {
              title: 'Mazu Festival Lucky Draw',
              description:
                'An interactive lucky draw experience blending numerology, temple fair aesthetics, card flipping, and animated visual atmosphere.',
              tags: ['React 19', 'Vite', 'Framer Motion', 'SASS'],
              image: 'https://poyu-chen.pyvot.uk/games-lottery/og-image.png',
              url: 'https://poyu-chen.pyvot.uk/games-lottery/',
              status: 'live',
            },
            {
              title: 'Tank Battle',
              description:
                'A browser remake of a classic tank game with keyboard and touch controls, AI enemies, levels, and 8-bit feedback.',
              tags: ['React 19', 'Vite', 'Canvas', 'Web Audio API', 'RWD'],
              image: 'https://poyu-chen.pyvot.uk/games-tank-battle/og-image.png',
              url: 'https://poyu-chen.pyvot.uk/games-tank-battle/',
              status: 'live',
            },
          ],
        },
        customWebsites: {
          title: 'Brand Websites',
          items: [
            {
              title: 'Personal Brand Website (This Site)',
              description:
                'My personal site built with Quasar + Vue 3: bilingual, light and dark themes, per-page URLs and SEO.',
              aiRole:
                'Started from a SPEC and PLAN; a coding agent built it in 7 phases, each reviewed independently by a different model, with 80 automated check combinations as the gate.',
              tags: ['Vue 3', 'Quasar', 'i18n', 'SEO', 'Playwright'],
              image: 'https://poyu-chen.pyvot.uk/images/og-site.png',
              url: '/',
              status: 'live',
            },
          ],
        },
      },
    },
  },
  aboutPage: {
    head: {
      eyebrow: 'About',
      summary:
        'R&D Manager. I turn complex systems, cross-team requirements and delivery into structures that can keep evolving.',
    },
    intro: [
      'I started as a Java engineer and spent 13 years on connected vehicles, IoT, membership integration, e-commerce and government projects.',
      'Later I led teams of 32 to 40 people, owning technical direction, architecture decisions and delivery rhythm.',
      'Today I am R&D Manager at Keywin, focused on IoT, AI and enterprise products, and on bringing AI into how the team builds software.',
    ],
    quote:
      'What matters is not just building the system, but organizing its complexity so the team can keep delivering and keep growing.',
    experience: {
      title: 'Experience',
      subtitle: 'From engineer to R&D leadership over 13 years.',
    },
    skills: {
      title: 'Strengths',
      groups: [
        {
          title: 'Architecture and integration',
          items: [
            'System architecture',
            'Microservices',
            'API design',
            'SSO / identity',
            'Event-driven systems',
          ],
        },
        {
          title: 'Backend and data',
          items: [
            'Java / Spring Boot',
            '.NET Core',
            'PostgreSQL',
            'SQL Server',
            'Redis',
            'Message queues',
          ],
        },
        {
          title: 'Frontend and cloud',
          items: ['Vue.js', 'React', 'AWS', 'Azure', 'Docker', 'CI/CD'],
        },
        {
          title: 'Leadership and process',
          items: [
            'R&D management',
            'Engineering standards',
            'AI-assisted development',
            'DevSecOps',
            'Growing engineers',
          ],
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Talk tech or work together',
      text: 'I am happy to exchange ideas and discuss collaboration. Send an email or leave a message, and I will reply as soon as I can.',
      emailCta: 'Email me',
      github: 'GitHub',
      resume: 'CakeResume',
    },
  },
  form: {
    title: 'Leave a message',
    name: 'Your name',
    email: 'Email',
    message: 'What would you like to talk about?',
    submit: 'Send',
    nameRequired: 'Please enter your name',
    emailRequired: 'Please enter your email',
    emailInvalid: 'Please enter a valid email',
    messageRequired: 'Please enter a message',
    success: 'Thanks, I will get back to you soon.',
    error: 'Sending failed. Please try again later or email me directly.',
  },
}
