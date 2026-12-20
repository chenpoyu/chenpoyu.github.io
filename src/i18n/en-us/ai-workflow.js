export default {
  aiWorkflowPage: {
    hero: {
      eyebrow: 'AI Engineering Workflow',
      title: 'AI inside the engineering process, not just a code generator',
      subtitle:
        'AI takes part in every stage, from requirements and architecture to implementation, testing and production delivery. Each stage has a clear scope, permissions and acceptance criteria.',
      description:
        'I split the work across several AI tools: one designs and reviews, another implements and tests, and they check each other. No single AI designs, writes and signs off on its own work. Whether a requirement is right, which trade-off to take and whether something ships stay human decisions.',
      panelLabel: 'Core principle',
      panelTitle: 'AI can act on its own, inside clear boundaries',
      panelBody:
        'The goal is not to hold AI back. It is to focus human judgment where it matters: design direction, high-risk operations and final acceptance.',
      primaryCta: 'See the workflow',
      secondaryCta: 'See shipped work',
    },
    roles: [
      {
        value: 'Human',
        label: 'Decides and approves',
        caption: 'Requirements, trade-offs, releases and risky operations',
      },
      {
        value: 'Design AI',
        label: 'Discusses and reviews',
        caption: 'Options, specs and cross-review findings',
      },
      {
        value: 'Coding agent',
        label: 'Builds and tests',
        caption: 'Implements the plan, runs tests, reports evidence',
      },
      {
        value: 'Toolchain',
        label: 'Verifiable record',
        caption: 'Git, tests, CI/CD, logs and deployments',
      },
    ],
    states: {
      eyebrow: 'Done Is Not Done',
      title: 'When AI says "done", it usually is not',
      subtitle:
        'AI easily treats "written" as "finished". On every project I check these states separately.',
      items: [
        {
          title: 'Code complete ≠ release ready',
          description: 'Scope of change, docs, configuration and open items still need checking.',
        },
        {
          title: 'Tests pass ≠ production works',
          description: 'Passing locally and in CI only proves it holds under test conditions.',
        },
        {
          title: 'Build succeeds ≠ deployment succeeds',
          description: 'Deployment also involves environments, permissions, backups and rollback.',
        },
        {
          title: 'Service running ≠ business working',
          description:
            'A running service does not mean the data, transactions and reports are right.',
        },
      ],
    },
    pipeline: {
      eyebrow: 'Workflow',
      title: 'Seven stages from requirement to production',
      subtitle: 'Not every task goes through all of them. The higher the risk, the more gates.',
      gateLabel: 'Human gate',
      gateText: 'Moves on only after I approve',
      codaLabel: 'Discuss first, then build',
      codaText:
        'Discussion and implementation are separate stages. I tell the AI explicitly when we are only discussing, and production code is not touched before approval.',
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
    tracks: {
      eyebrow: 'Two Contexts',
      title: 'New products and live systems need different approaches',
      subtitle:
        'With a new product the risk is doing too much at once. With a live system it is breaking what people already use.',
      closingLabel: 'Key point',
      items: [
        {
          eyebrow: 'New Product',
          title: 'New product: define the scope first',
          bullets: [
            'Spend time on system boundaries, product positioning and future growth',
            'Plan the MVP, later phases and release criteria separately',
            'Design CI/CD, permissions, deployment and operations from day one',
          ],
          closing:
            'The biggest risk is building too much at once. Decide what to do now, what to defer and what not to build at all.',
        },
        {
          eyebrow: 'Live System',
          title: 'Live system: understand before changing',
          bullets: [
            'Map the existing code, data, dependencies and production constraints instead of asking AI to rewrite everything',
            'Prioritize backward compatibility, data consistency, cutover strategy and rollback',
            'Make AI separate pre-existing problems from regressions introduced by this change',
            'Investigate production read-only first, then decide whether to change anything',
          ],
          closing:
            'For a system real customers depend on, passing local tests is not a successful release.',
        },
      ],
    },
    lessons: {
      eyebrow: 'Lessons',
      title: 'This process came from real problems',
      subtitle:
        'Each card shows a situation I actually ran into, and how the process changed afterwards.',
      fixLabel: 'What changed',
      items: [
        {
          problem: 'AI started changing code while we were still discussing',
          fix: 'Discussion, spec, plan and implementation became separate stages with human gates; before approval the AI only analyzes and writes documents.',
        },
        {
          problem: 'AI reported "done" while tests were failing or blocked',
          fix: 'Every item is marked PASS / FAIL / BLOCKED instead of a completion percentage, and offline fixes are tracked separately from live verification.',
        },
        {
          problem:
            'Conclusions drawn without evidence, such as blaming slow disks for a stuck CI runner',
          fix: 'Collect raw data read-only first, write a root-cause analysis, then decide whether to change the environment.',
        },
        {
          problem:
            'Technically possible but wrong for the product, such as using an external API for 24/7 real-time recognition',
          fix: 'Beyond whether the demo works, weigh operating hours, latency, external dependencies and long-term cost.',
        },
      ],
    },
    cases: {
      eyebrow: 'Evidence',
      title: 'Engineering evidence, not productivity slogans',
      subtitle:
        'These numbers show engineering scale and verification scope. They do not mean AI did all the work, and they do not translate into a speed-up figure. Company projects are anonymized.',
      items: [
        {
          eyebrow: 'Personal project',
          title: 'This website redesign',
          status: 'Live',
          bullets: [
            'Started from a SPEC and PLAN, built in 7 phases; after each phase a different model reviewed the work before fixes',
            'Reviews caught real issues: invisible headings in light mode, a mobile menu trapped by the header, clipped diagram labels, a booking form scrolled off screen and SEO tags that were never shipped',
            'Upgraded every dependency to its latest version and moved to per-page URLs with static SEO tags',
          ],
          stats: [
            {
              value: '80',
              label: 'automated check combinations (page × width × theme × language)',
            },
            {
              value: '0',
              label: 'known dependency vulnerabilities',
            },
          ],
        },
        {
          eyebrow: 'Company project · new product',
          title: 'Cloud + edge IoT platform',
          status: 'MVP in progress',
          bullets: [
            'Designed requirements, cloud/edge responsibilities, CI/CD and SIT/UAT environments together',
            'Automatic deployment to SIT, human approval for UAT, plus code quality checks',
            'When CI got stuck, evidence was gathered read-only and a root-cause analysis written before touching the environment',
          ],
          stats: [
            {
              value: '2,995',
              label: 'tests passing in a single CI run (backend, frontend, edge)',
            },
          ],
        },
        {
          eyebrow: 'Company project · live system',
          title: 'IoT system modernization and cutover',
          status: 'Phase 1 live',
          bullets: [
            'Mapped the existing system, database, MQTT, edge software and differences between customer sites',
            'Cut over in batches instead of running two systems long term; delayed the release when data import showed problems',
            'With no vehicles on site to test, checked services, cameras and logs first, then waited for real events to verify business behavior',
          ],
          stats: [
            {
              value: '22M+',
              label: 'historical records migrated',
            },
            {
              value: '53',
              label: 'database tables',
            },
          ],
        },
      ],
    },
    adoption: {
      eyebrow: 'For Teams',
      title: 'Adopting AI development is more than buying seats',
      subtitle:
        'When I drive AI development inside my company, the focus is process, quality, security and cost, not just tools. If your team wants to adopt it, this is how I would approach it.',
      typesLabel: 'Three services that often get mixed up',
      types: [
        {
          title: 'AI tool training',
          description: 'How to use ChatGPT, Claude or Copilot.',
        },
        {
          title: 'Prompt training',
          description: 'How to get better output from a model.',
        },
        {
          title: 'AI engineering workflow adoption',
          description:
            'Connecting AI to your existing development, testing, review, security and management processes. This is my main focus.',
          highlight: true,
        },
      ],
      stepsLabel: 'How adoption works',
      steps: [
        {
          title: 'Assess the current state',
          description: 'Tech stack, Git, testing, deployment and the team’s pain points.',
        },
        {
          title: 'Pilot on a real project',
          description:
            'Set up specs, reviews, human gates and acceptance criteria, and prove the process with real output.',
        },
        {
          title: 'Connect the infrastructure',
          description: 'CI/CD, automated tests, code quality and access control.',
        },
        {
          title: 'Turn what works into shared standards',
          description: 'Capture it as guidelines and Skills to reduce dependence on a single tool.',
        },
        {
          title: 'Scale and keep improving',
          description: 'Expand through real cases, tracking quality, cost and delivery speed.',
        },
      ],
      standardsLabel: 'Engineering standards I care about',
      standards: [
        'AI-written code still goes through tests, review and CI gates',
        'Least privilege, no secrets pasted into chats, read-only first in production',
        'Match the model to the task to control tokens and cost',
        'Adoption should not become extra administrative overhead',
      ],
    },
    tools: {
      eyebrow: 'Current Stack',
      title: 'Tools I use today',
      asOf: 'December 2026',
      roleLabel: 'Role',
      toolLabel: 'Tools',
      note: 'This shifts with the task and usage limits. The principle stays: design, implementation and review are never all done by the same AI.',
      rows: [
        {
          role: 'Requirements, option analysis, result review',
          tools: 'ChatGPT',
        },
        {
          role: 'Architecture, SPEC / PLAN',
          tools: 'Claude Opus',
        },
        {
          role: 'Implementation and testing',
          tools: 'Claude Code (Sonnet), Codex',
        },
        {
          role: 'Independent review',
          tools: 'Codex, a second Claude model',
        },
        {
          role: 'Phased development framework',
          tools: 'Superpowers, Skills',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Shipped Work',
      title: 'Shipped work',
      subtitle:
        'Education products, interactive games and brand websites, all live and ready to open.',
      groups: {
        educationalWebsites: {
          title: 'Education and Cognitive Training Products',
          items: [
            {
              title: 'Kids Playground (Age 2-6)',
              description:
                'A suite of 9 interactive learning games for young children, including color matching, animal cards, number balloons, and achievement mechanics.',
              aiRole:
                'AI helped break down rules, expand level copy, explore voice interaction ideas, and widen UI directions, then the flow, pacing, and guidance were pulled back into one learning experience.',
              impact:
                'A few isolated game ideas became a more complete educational product with clearer progression and repeatable use.',
              tags: ['React 19', 'Vite', 'Canvas', 'Web Audio API', 'Web Speech API'],
              image: 'https://chenpoyu.github.io/games-kids-playground/og-image.png',
              url: 'https://chenpoyu.github.io/games-kids-playground/',
              status: 'live',
            },
            {
              title: 'SilverVibe — Senior Cognitive Training Platform',
              description:
                'A cognitive training platform for older adults featuring 16 games, voice support, and accessibility-conscious interaction patterns.',
              aiRole:
                'AI helped expand game directions, prompt language, and draft copy, then readability, pacing, and accessibility were tuned back around senior users.',
              impact:
                'The project could move faster without sacrificing usability in a space where interaction burden matters a lot.',
              tags: ['React 19', 'Vite', 'SCSS', 'Web Speech API', 'Web Audio API', 'WCAG 2.1 AA'],
              image: 'https://chenpoyu.github.io/games-sliver-vibe/og-banner.svg',
              url: 'https://chenpoyu.github.io/games-sliver-vibe/',
              status: 'live',
            },
          ],
        },
        games: {
          title: 'Interactive Games and Theme Projects',
          items: [
            {
              title: 'Mazu Festival Lucky Draw',
              description:
                'An interactive lucky draw experience blending numerology, temple fair aesthetics, card flipping, and animated visual atmosphere.',
              aiRole:
                'AI helped explore narrative tone, draw copy, and visual mood directions quickly, then the ritual feel, pacing, and interaction flow were aligned by hand.',
              impact:
                'The result became a more memorable themed experience instead of a standard lucky draw page.',
              tags: ['React 19', 'Vite', 'Framer Motion', 'SASS'],
              image: 'https://chenpoyu.github.io/games-lottery/og-image.png',
              url: 'https://chenpoyu.github.io/games-lottery/',
              status: 'live',
            },
            {
              title: 'Tank Battle',
              description:
                'A browser remake of a classic tank game with keyboard and touch controls, AI enemies, levels, and 8-bit feedback.',
              aiRole:
                'AI helped with level rhythm ideation, control hints, and technical direction, then collisions, responsiveness, controls, and game feel were handled directly.',
              impact:
                'It moved from concept to replayable browser game faster without giving up the parts that make it feel right.',
              tags: ['React 19', 'Vite', 'Canvas', 'Web Audio API', 'RWD'],
              image: 'https://chenpoyu.github.io/games-tank-battle/og-image.png',
              url: 'https://chenpoyu.github.io/games-tank-battle/',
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
              impact: 'More than a resume page: the site itself demonstrates the workflow.',
              tags: ['Vue 3', 'Quasar', 'i18n', 'SEO', 'Playwright'],
              image: 'https://chenpoyu.github.io/images/og-site.png',
              url: '/',
              status: 'live',
            },
          ],
        },
      },
    },
    seo: {
      collectionName: 'AI Development Workflow - Poyu Chen',
      description:
        'How I bring AI into the engineering process: multi-model roles, cross-review, human gates and engineering evidence, plus shipped projects and team adoption.',
      breadcrumbName: 'AI Development Workflow',
    },
    labels: {
      aiRole: 'How AI was used',
      impact: 'Delivery value',
    },
    status: {
      live: 'Live',
    },
    cta: {
      visit: 'Open project',
      source: 'Source code',
    },
  },
}
