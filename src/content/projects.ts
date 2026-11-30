import type { Media, Project } from './project-schema.ts'
import { showcaseProjects } from './showcase-projects.ts'

const privacyDataset: Media = {
  src: '/images/projects/ai-privacy/repository-view.png', width: 1844, height: 917,
  alt: 'Privacy Playground Dataset Explorer with dataset choices and cards for overview, distribution and features',
  caption: 'Dataset Explorer screenshot from the project’s GitHub README.',
}
const privasimuDashboard: Media = {
  src: '/images/projects/privasimu/public-dashboard.webp', width: 2732, height: 1900,
  alt: 'PRIVASIMU dashboard with assessment history, compliance charts and a task list',
  caption: 'Dashboard image from PRIVASIMU’s public website, shown for product context.',
}
const fileButlerMedia: Media[] = [
  { src: '/images/projects/file-butler/organize-preview.png', width: 1375, height: 900, alt: 'File Butler preview listing sample files, proposed folders and selection checkboxes', caption: 'Organize preview with sample files and proposed destinations.' },
  { src: '/images/projects/file-butler/duplicates.png', width: 1375, height: 900, alt: 'File Butler duplicate scan in dark mode', caption: 'Exact duplicate results before selection for quarantine.' },
  { src: '/images/projects/file-butler/bulk-rename.png', width: 1375, height: 900, alt: 'File Butler bulk rename preview with original and proposed PDF filenames', caption: 'Bulk rename preview showing proposed names before applying changes.' },
]
const ticketnestDiscordTicket: Media = {
  src: '/images/projects/ticketnest/discord-ticket-redacted.png', width: 1005, height: 550,
  alt: 'TicketNest in Discord showing a closed ticket, its activity history and staff controls, with the title redacted',
  caption: 'TicketNest’s closed-ticket view in Discord. The ticket title has been redacted.',
}
const ticketnestDiscordIntake: Media = {
  src: '/images/projects/ticketnest/discord-intake.png', width: 818, height: 302,
  alt: 'TicketNest support panel in Discord with a category dropdown for opening a private ticket',
  caption: 'TicketNest’s support panel in Discord, where members select a category to open a private ticket.',
}
const ticketnestTranscript: Media = {
  src: '/images/projects/ticketnest/transcript.png', width: 1120, height: 710,
  alt: 'TicketNest HTML transcript with a short example conversation between a requester and a support agent',
  caption: 'HTML export rendered by TicketNest using fictional messages and identifiers.',
}

export const projects: Project[] = [
  {
    slug: 'ai-privacy', title: 'Does AI Invade Your Privacy?',
    summary: 'A team research project comparing how two privacy methods affect model accuracy and how we explain predictions.',
    type: 'Academic team project', categories: ['AI & Research', 'Software', 'IT & Product'],
    featured: true, published: true, role: 'Model & Evaluation Lead', technologies: ['DP-SGD', 'Federated learning', 'SHAP'],
    art: 'privacy', thumbnail: privacyDataset,
    media: [privacyDataset, { src: '/images/projects/ai-privacy/live-app.png', width: 1440, height: 900, alt: 'Welcome to Privacy Playground dialog explaining the privacy and accuracy trade-off', caption: 'Welcome dialog captured from the live Privacy Playground.' }],
    links: [{ label: 'View on GitHub', url: 'https://github.com/almirarana31/ai-privacy', kind: 'repo' }, { label: 'Open live demo', url: 'https://ai-privacy-frontend.vercel.app', kind: 'demo' }],
    sections: [
      { title: 'The problem', body: 'One accuracy score can hide what changes when you add privacy protections. We wanted people to be able to compare those changes for themselves.' },
      { title: 'My contribution', body: 'I led the model comparison and evaluation. We tested differential privacy and federated learning with logistic regression and feedforward neural networks.' },
      { title: 'How we tested it', body: 'We used cross-validation on the CDC Diabetes and Adult datasets, used SHAP to explain predictions and ran a user survey.' },
      { title: 'Limitations', body: 'The results depend on the data, the model and how it was tested. The app shows the results from our experiments.' },
    ],
  },
  {
    slug: 'privasimu', title: 'PRIVASIMU',
    summary: 'Web application development and technical documentation for an enterprise platform.',
    type: 'Professional experience', status: 'Internship', categories: ['IT & Product', 'Software'],
    featured: true, published: true, role: 'Information Technology Intern', dateLabel: 'Sep 2025 to Jul 2026',
    technologies: [], art: 'platform', thumbnail: privasimuDashboard, media: [],
    links: [{ label: 'Visit PRIVASIMU’s website', url: 'https://www.privasimu.com/', kind: 'demo' }],
    sections: [
      { title: 'The work', body: 'During my internship in Jakarta, I built web applications, supported software development and authored technical documentation.' },
      { title: 'Client demos', body: 'I led internal projects and showed clients and potential partners how the platform worked.' },
    ],
  },
  {
    slug: 'file-butler', title: 'File Butler',
    summary: 'A Windows desktop utility for previewing file organisation, finding exact duplicates and applying batch renames.',
    type: 'Personal software project', categories: ['Software', 'IT & Product'],
    featured: true, published: true, technologies: ['Python', 'PySide6', 'SQLite'], art: 'files',
    thumbnail: fileButlerMedia[0], media: fileButlerMedia,
    links: [{ label: 'View on GitHub', url: 'https://github.com/almirarana31/File-Butler', kind: 'repo' }],
    sections: [
      { title: 'The problem', body: 'Organising a cluttered folder can require many repetitive moves and renames. People need to see what will happen before applying changes to their files.' },
      { title: 'How it works', body: 'File Butler previews proposed destinations before you apply them. Duplicate scans leave every file unselected by default, and the operation history supports undo for eligible changes.' },
      { title: 'Limitations', body: 'The app targets local Windows folders. Its documentation lists unsupported cases, including network locations and moves across volumes.' },
    ],
  },
  {
    slug: 'ticketnest', title: 'TicketNest',
    summary: 'A self-hosted Discord bot for private support tickets, staff workflows and transcript exports.',
    type: 'Personal software project', categories: ['IT & Product', 'Software'],
    featured: true, published: true, technologies: ['Python', 'Discord'], art: 'tickets',
    thumbnail: ticketnestDiscordTicket, media: [ticketnestDiscordIntake, ticketnestDiscordTicket, ticketnestTranscript],
    links: [{ label: 'View on GitHub', url: 'https://github.com/almirarana31/TicketNest-v2.0', kind: 'repo' }],
    sections: [
      { title: 'The problem', body: 'Requesters need a predictable place to ask for support, and staff need to see who owns each request.' },
      { title: 'How it works', body: 'Members use a category-specific intake form to open a private ticket. Staff can claim or transfer tickets, set priorities, close or reopen requests, and review transcripts and audit logs.' },
      { title: 'Evidence', body: 'The gallery shows the bot’s intake panel and closed-ticket controls in Discord, alongside an HTML transcript export generated offline with fictional data.' },
    ],
  },
  ...showcaseProjects,
]
