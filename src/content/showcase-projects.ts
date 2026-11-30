import type { Media, Project } from './project-schema.ts'

const petWardrobe: Media = {
  src: '/images/projects/desktop-pet/wardrobe.png', width: 894, height: 593,
  alt: 'Pocket Companion wardrobe with a cat preview and controls for coat and eye colours',
  caption: 'Pocket Companion’s native wardrobe and pixel-art pet preview.',
}
const cherryDashboard: Media = {
  src: '/images/projects/cherrypick/dashboard.png', width: 1440, height: 900,
  alt: 'CherryPick’s Overview dashboard with application status totals and upcoming events',
  caption: 'CherryPick’s dashboard in a fresh browser profile.',
}
const animalParksMeadow: Media = {
  src: '/images/projects/animal-parks/meadow.webp', width: 1920, height: 1080,
  alt: 'Animal Parks cover with deer, rabbits and a fox in Sunny Meadow',
  caption: 'Original Animal Parks store artwork made from an in-game capture.',
}
const departmentArt: Media = {
  src: '/images/projects/the-last-department/key-art.webp', width: 1920, height: 1080,
  alt: 'The Last Department cover art for a Roblox industrial simulator',
  caption: 'Original promotional artwork for The Last Department.',
}
const wardMenu: Media = {
  src: '/images/projects/the-ward/menu.webp', width: 990, height: 557,
  alt: 'The Ward title screen with Play, Options and Exit over a dark hospital room',
  caption: 'The Ward’s main menu from the team’s project presentation.',
}

export const showcaseProjects: Project[] = [
  {
    slug: 'desktop-pet', title: 'Pocket Companion',
    summary: 'A Windows desktop pet with pixel-art companions, a customisable wardrobe and a focus timer.',
    type: 'Desktop pet app', categories: ['Creative Technology', 'Software'],
    featured: true, published: true, technologies: ['Python', 'PySide6'], art: 'platform',
    thumbnail: petWardrobe,
    media: [petWardrobe, { src: '/images/projects/desktop-pet/care.png', width: 383, height: 478, alt: 'Pocket Companion care panel with fullness, happiness, energy and affection', caption: 'Native care panel showing the pet’s needs and available interactions.' }],
    links: [{ label: 'View on GitHub', url: 'https://github.com/almirarana31/Desktop-Pet', kind: 'repo' }],
    sections: [
      { title: 'Desktop companion', body: 'A cat, dog or rabbit roams in a transparent overlay while you work. Feed it, play with it or leave it in stationary mode when you want fewer distractions.' },
      { title: 'Customisation and focus', body: 'The wardrobe combines coats, eye colours and accessories. Theme, size, speech bubbles and motion can be adjusted, and pet progress is stored locally.' },
    ],
  },
  {
    slug: 'cherrypick', title: 'CherryPick',
    summary: 'A local-first Chrome extension for capturing job listings and keeping applications, interviews and follow-ups organised.',
    type: 'Browser extension', categories: ['IT & Product', 'Software'],
    featured: true, published: true, technologies: ['React', 'TypeScript', 'Chrome Manifest V3'], art: 'files',
    thumbnail: cherryDashboard,
    media: [cherryDashboard],
    links: [{ label: 'View on GitHub', url: 'https://github.com/almirarana31/CherryPick', kind: 'repo' }],
    sections: [
      { title: 'Application workflow', body: 'Capture a listing or enter it manually, review the details, then track its progress in a Kanban board or searchable list. The calendar brings interviews, deadlines and follow-ups together.' },
      { title: 'Local data', body: 'The extension stores records in Chrome and supports CSV reporting plus JSON backup and restore. Listing capture was tested against fixtures, and compatibility with live job sites can vary.' },
    ],
  },
  {
    slug: 'animal-parks', title: 'Animal Parks',
    summary: 'A cosy Roblox experience about exploring themed parks and building affection with animals through feeding and petting.',
    type: 'Roblox experience', categories: ['Game Development', 'Creative Technology'],
    featured: true, published: true, technologies: ['Roblox Studio', 'Luau'], art: 'platform',
    thumbnail: animalParksMeadow,
    media: [animalParksMeadow, { src: '/images/projects/animal-parks/frostfall.webp', width: 1920, height: 1080, alt: 'Animal Parks store image showing the snowy Frostfall Grove area', caption: 'Frostfall Grove store artwork made from an in-game capture.' }],
    links: [{ label: 'View Roblox creator profile', url: 'https://www.roblox.com/users/7017856575/profile', kind: 'demo' }],
    sections: [
      { title: 'Exploration and care', body: 'A lobby connects themed parks. Players pet and feed animals, discover their food preferences and work toward park goals that unlock new destinations.' },
      { title: 'Social play', body: 'Free Roam gives players a place to spend time together without progression goals. The portfolio images use the project’s own animal models and environments.' },
    ],
  },
  {
    slug: 'the-last-department', title: 'The Last Department',
    summary: 'A multiplayer Roblox simulator about processing strange packages, upgrading workstations and unlocking new departments.',
    type: 'Roblox experience', categories: ['Game Development', 'Creative Technology'],
    featured: true, published: true, technologies: ['Roblox Studio', 'Luau'], art: 'platform',
    thumbnail: departmentArt,
    media: [departmentArt, { src: '/images/projects/the-last-department/processing-art.webp', width: 1920, height: 1080, alt: 'The Last Department promotional artwork about processing packages', caption: 'The Last Department’s promotional artwork for the processing loop.' }],
    links: [{ label: 'Open experience on Roblox', url: 'https://www.roblox.com/games/80059370395067/', kind: 'demo' }],
    sections: [
      { title: 'The workstation loop', body: 'Players share a facility and operate their own workstations. Packages arrive by conveyor, and processing them earns credits for machine upgrades and access to new departments.' },
      { title: 'Progression', body: 'Department rules and manual override minigames vary the work. Promotion lets players reset progress for permanent bonuses.' },
    ],
  },
  {
    slug: 'the-ward', title: 'The Ward',
    summary: 'A team-built Unity survival horror game set in a hospital, with first-person exploration, combat and inventory.',
    type: 'Team game development project', categories: ['Game Development', 'Software'],
    featured: true, published: true, technologies: ['Unity', 'C#'], art: 'platform',
    thumbnail: wardMenu,
    media: [wardMenu, { src: '/images/projects/the-ward/inventory.webp', width: 1067, height: 602, alt: 'The Ward first-person hospital scene with weapon pickups and the inventory HUD', caption: 'Inventory and pickup interface from the team’s project presentation.' }],
    links: [],
    sections: [
      { title: 'Game design', body: 'The Ward combines first-person exploration and combat across hospital floors. The inventory HUD and outlined pickups help players identify equipment in dimly lit rooms.' },
      { title: 'My contribution', body: 'I worked on the weapon inventory HUD, integrated inventory into the second floor, and made typography and UI layering fixes.' },
    ],
  },
]
