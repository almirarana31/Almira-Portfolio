import type { Project } from './project-schema.ts'

export const projects: Project[] = [
  {
    slug: 'ai-privacy', title: 'Does AI Invade Your Privacy?',
    summary: 'Exploring how privacy-preserving machine learning changes what a model can learn and what users can understand.',
    type: 'Academic team project', categories: ['AI & Research', 'Software', 'IT & Product'],
    featured: true, published: true, role: 'Model & Evaluation Lead', technologies: ['DP-SGD', 'Federated learning', 'SHAP'],
    art: 'privacy', media: [], links: [],
    sections: [
      { title: 'The problem', body: 'Privacy trade-offs in machine learning are hard to see when results are presented as a single performance metric. Our academic team explored how to make those trade-offs easier to compare and discuss.' },
      { title: 'My contribution', body: 'As Model & Evaluation Lead, I focused on model comparison and evaluation for the team. The study explored differential privacy and federated learning with logistic regression and feedforward neural networks.' },
      { title: 'Evaluation approach', body: 'The project scope included cross-validation on the CDC Diabetes and Adult datasets, interpretation with SHAP, and a user survey. The team structured its communication around exploration, dataset context and interpretation.' },
      { title: 'Limitations', body: 'Privacy and utility depend on the dataset, model and evaluation protocol. The final evaluation report and application evidence are pending clearance for this portfolio.' },
    ],
  },
  {
    slug: 'privasimu', title: 'PRIVASIMU',
    summary: 'Web application development and technical documentation for an enterprise platform.',
    type: 'Professional experience', status: 'Internship', categories: ['IT & Product', 'Software'],
    featured: true, published: true, role: 'Information Technology Intern', dateLabel: 'Sep 2025 – Jul 2026',
    technologies: [], art: 'platform', media: [], links: [],
    sections: [
      { title: 'The work', body: 'During my internship in Jakarta, I built web applications, supported software development and authored technical documentation.' },
      { title: 'Product communication', body: 'I led internal projects and presented the company platform to enterprise clients and partners, translating technical functionality into explanations for the audience.' },
    ],
  },
  {
    slug: 'file-butler', title: 'File Butler',
    summary: 'A Windows-first utility concept for making repetitive file organisation easier to review.',
    type: 'Product concept', status: 'Concept', categories: ['Software', 'IT & Product'],
    featured: true, published: true, technologies: [], art: 'files', media: [], links: [],
    sections: [
      { title: 'The problem', body: 'Organising a cluttered folder can require many repetitive moves and renames. People need to see what will happen before applying changes to their files.' },
      { title: 'Proposed workflow', body: 'The design brief proposes folder selection, a read-only preview with conflict feedback, explicit confirmation and an operation history for eligible reversals.' },
      { title: 'Next steps', body: 'Verify the implementation and test the workflow using disposable example files before sharing screenshots or making release claims.' },
    ],
  },
  {
    slug: 'ticketnest', title: 'TicketNest',
    summary: 'A Discord support workflow concept that gives incoming requests a clear path to resolution.',
    type: 'Product concept', status: 'Concept', categories: ['IT & Product', 'Software'],
    featured: true, published: true, technologies: [], art: 'tickets', media: [], links: [],
    sections: [
      { title: 'The problem', body: 'Requesters need a predictable place to ask for support, and staff need to see who owns each request.' },
      { title: 'Proposed workflow', body: 'The brief defines an intake form, ticket assignment and closure, with restricted transcripts as a design requirement. Staff and requester interactions are designed for distinct permissions.' },
      { title: 'Next steps', body: 'Review the implementation and validate the experience with sanitised test data before sharing workflow evidence.' },
    ],
  },
]
