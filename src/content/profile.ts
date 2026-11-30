export const site = {
  name: 'Almira Rana',
  role: 'Software Developer & Product-Focused Technologist',
  location: 'Wollongong, NSW, Australia',
  intro: 'I’m a Computer Science student and developer exploring the intersection of software engineering, product development, artificial intelligence and interactive experiences. I enjoy turning complex problems into intuitive digital solutions.',
}

export const experience = [
  { group: 'Employment', title: 'Information Technology Intern', organisation: 'PRIVASIMU', date: 'Sep 2025 – Jul 2026', location: 'Jakarta', description: 'Built web applications, authored technical documentation, led internal projects and presented the platform to enterprise clients and partners.' },
  { group: 'Employment', title: 'Customer Service Event Staff', organisation: 'Event Force (ACESGroup)', date: 'Oct 2026 – Present', location: 'Sydney, NSW', description: 'Support venue visitors with ticketing, queue management and directions while following venue procedures.' },
  { group: 'Teaching', title: 'Maths Tutor', organisation: 'Ezy Math Tutoring', date: 'Oct 2026 – Present', location: 'Sydney, NSW', description: 'Adapt one-on-one sessions, track progress and communicate with students and parents.' },
  { group: 'Teaching', title: 'Game Development Tutor', organisation: 'Self-employed', date: 'Feb – Jun 2026', location: 'Jakarta', description: 'Mentored students one-on-one, breaking down complex ideas and giving feedback.' },
  { group: 'Teaching', title: 'Teaching Assistant', organisation: 'BINUS University', date: 'Sep 2024 – Jun 2025', location: 'Jakarta', description: 'Taught Algorithm and Programming and Data Structures, preparing practical exercises and interactive quizzes.' },
  { group: 'Leadership', title: 'Batch 2 Student Lead', organisation: 'SheCodes Society', date: 'Jan – Jun 2025', description: 'Led a student committee and coordinated events with mentors, lecturers and students.' },
  { group: 'Leadership', title: 'Creative Coordinator', organisation: 'Google Developers Group on Campus', date: 'Oct 2024 – Jul 2025', location: 'Jakarta', description: 'Coordinated design workflows for events and social media across divisions.' },
  { group: 'Leadership', title: 'Secretary', organisation: 'Robogals Jakarta', date: 'Oct 2023 – Jul 2025', description: 'Prepared proposals, correspondence and reports.' },
]
export const education = [
  { title: 'Bachelor of Computer Science (Double Degree)', organisation: 'University of Wollongong', date: 'Jul 2026 – Present', country: 'Australia' },
  { title: 'Bachelor of Computer Science', organisation: 'BINUS University International', date: 'Sep 2023 – Present', country: 'Indonesia', note: '3.9 GPA' },
  { title: 'Engineering Foundation Year', organisation: 'University of Twente', date: 'Sep 2022 – Jun 2023', country: 'Netherlands' },
]
type Publication = {
  title: string; summary: string; authors?: string; venue?: string; year?: number
  link?: { url: string; label: string }
}
export const research: Publication[] = [
  {
    title: 'Ethical Boundaries in the Age of AI: Balancing Innovation and Privacy Protection',
    summary: 'Research on the tension between AI innovation and the protection of individual privacy.',
    authors: 'Almira Farahiyah Shafiqa Rana, Abyan Ali Kartasasmita, Edward Liandi, Nunung Nurul Qomariyah, Feri Setiawan',
    venue: 'EECSI', year: 2026,
    link: { url: 'https://eecsi.org/wp-content/uploads/2026/08/Conference-Program-EECSI-2026.pdf#page=36', label: 'View presentation in conference programme (PDF)' },
  },
  {
    title: 'Evaluating Mental Health Awareness on TikTok and Twitter with Sentiment Analysis and XGBoost',
    summary: 'A comparison of engagement with mental health awareness content on TikTok and Twitter using sentiment analysis and machine learning.',
    authors: 'Almira Farahiyah Shafiqa Rana, Troy Poetra Prajoga, Pranav Harish Nathani, Nunung Nurul Qomariyah, Raymond Bahana',
    venue: 'ICoICT', year: 2025,
    link: { url: 'https://doi.org/10.1109/ICOICT66265.2025.11192874', label: 'View paper on IEEE Xplore' },
  },
]
export const skills = [
  { title: 'IT & Product', items: ['Technical documentation', 'Platform presentations', 'Customer support', 'UX research', 'UX design', 'Web design', 'IT consulting', 'Product development', 'Project coordination', 'Workshop facilitation'] },
  { title: 'Software', items: ['Web applications', 'Algorithms', 'Data structures', 'Web development', 'Application development', 'Custom software development', 'Python', 'Java', 'React', 'TypeScript', 'SQLite'] },
  { title: 'AI & Research', items: ['Model evaluation', 'Federated learning', 'AI privacy', 'Data visualization', 'Tableau', 'Sentiment analysis', 'Machine learning', 'XGBoost', 'Generative AI foundations'] },
  { title: 'Game Development', items: ['One-on-one mentoring', 'Explaining game development concepts', 'Unity', 'C#', 'Roblox Studio', 'Luau'] },
]
