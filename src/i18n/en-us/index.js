import site from './site'

export default {
  myname: 'Poyu Chen 陳柏妤',
  footer: 'Copyright © 2026 Poyu Chen. All rights reserved.',
  header: {
    brand_name_primary: 'Poyu Chen',
    brand_name_secondary: '陳柏妤',
    theme: 'Toggle color mode',
    language: 'Switch language',
    menu: 'Open menu',
  },
  error404: {
    title: 'Nothing here — this page does not exist.',
    home: 'Back to home',
  },
  experience: {
    timeline: [
      {
        year: 'Aug 2026 - Present',
        title: 'R&D Manager',
        company: 'Keywin',
        description:
          "Lead R&D management, technical architecture planning, and product development for the company's IoT, AI, and enterprise application products. Oversee R&D resources, project delivery, and technical decisions, driving engineering standardization, automation, and productization while balancing system quality, information security, operational stability, and long-term maintenance cost.",
        achievements: [
          'R&D Management & Project Delivery: Coordinate cross-product R&D teams, resource allocation, requirement priorities, and project schedules; established work-item tracking and delivery acceptance mechanisms to improve R&D management transparency.',
          'Product Architecture & Technical Decisions: Lead architecture design for IoT, AI, Edge Computing, and cloud platforms, legacy system modernization, and shared-module planning to improve product scalability and maintainability.',
          'R&D Process & Engineering Governance: Drive CI/CD, DevSecOps, MLOps, AI-assisted development, and engineering standards, establishing standardized development, testing, deployment, and quality-control processes.',
          'Technical Operations & Cross-team Collaboration: Own cloud infrastructure, information security, production stability, and critical technical incidents; partner with business and project teams on requirement assessment, technical feasibility analysis, and cost planning.',
        ],
      },
      {
        year: 'Aug 2022 - Mar 2026',
        title: 'Technical Manager (Director of Software Project Division)',
        company: 'Weyi Technology Co., Ltd.',
        description:
          'Serve as Director of Software Project Division, managing 4 departments (Accounting, IoT, Membership, HR/Payroll) with up to 32 team members',
        achievements: [
          'Responsible for software project development including government bids and customized projects',
          'Established technical standards and development processes, defined public development frameworks',
          'Continuously understand execution unit work, provide experience sharing and tool implementation',
          'Help colleagues improve productivity and optimize workflows',
        ],
      },
      {
        year: '2019 - Dec 2025',
        title: 'Technical Manager (Director of Project Department)',
        company: 'Yesee Enterprise Co., Ltd.',
        description:
          'Led technical department managing project development teams with up to 40 members',
        achievements: [
          'Handled government bids, customized software projects, and staff augmentation services',
          'Established company technical standards: public development frameworks, documentation specs, project workflows',
          'Led development of IoT systems, vehicle networking systems, and e-commerce platforms',
          'Designed system architecture for high-concurrency and high-traffic scenarios',
        ],
      },
      {
        year: 'Apr 2016 - 2019',
        title: 'Senior Engineer',
        company: 'Yesee Enterprise Co., Ltd.',
        description:
          'Responsible for Java system architecture development and maintenance, participated in core projects like vehicle networking and e-commerce',
        achievements: [
          'Led the architecture of an automaker connected-vehicle system',
          'Optimized system performance for high-concurrency scenarios',
          'Utilized Spring, Hibernate, MyBatis and other technologies',
          'Accumulated system architecture design and technology selection experience',
        ],
      },
      {
        year: 'Apr 2013 - Mar 2016',
        title: 'Technical Consultant (Java Engineer)',
        company: 'Hongyang Technology Co., Ltd.',
        description:
          'Contract engineer placed with a large systems integrator for development and maintenance',
        achievements: [
          'Rebuilt a local tax system (land value increment tax services)',
          'Built a consumer lifestyle services platform',
          'Maintained internal systems for a public-sector agency',
          'Used Java, Struts2, Spring, Oracle and other technologies',
        ],
      },
    ],
  },
  ...site,
}
