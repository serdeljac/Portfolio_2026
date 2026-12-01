export type SkillGroup = {
    title: string;
    items: string[];
}

// The primary skills: each one is used in FFXIV Radar, Taskco, this site or client work.
export const skillGroups: SkillGroup[] = [
    {
        title: 'Frontend',
        items: ['Vue 3', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3 / Sass', 'Vue Router', 'Leaflet'],
    },
    {
        title: 'Backend & data',
        items: ['Node.js', 'Express', 'PostgreSQL', 'SQL', 'REST APIs', 'Serverless functions', 'Zod', 'WordPress / PHP'],
    },
    {
        title: 'Testing',
        items: ['Vitest', 'Supertest'],
    },
    {
        title: 'Tooling & deploy',
        items: ['Git / GitHub', 'Vite', 'Vercel', 'Docker Compose', 'Claude Code', 'Figma'],
    },
]

// Highlighted with the accent outline.
export const coreSkills = ['Vue 3', 'TypeScript', 'JavaScript', 'Node.js', 'PostgreSQL'];

// Being learned on Taskco, not yet working skills. Shown as small text.
export const learningSkills = ['React', 'React Router', 'React Testing Library'];

// Shown as one line of small text under the primary skills.
export const otherSkills = ['Axios', 'Cheerio', 'MySQL', 'WooCommerce', 'Webflow', 'Stripe', 'PayPal', 'Mailchimp', 'AWS (S3)', 'Railway', 'Cloudflare', 'Google Analytics', 'Photoshop', 'Microsoft Office'];

export type ProjectLink = { label: string; url: string };

export type Project = {
    title: string;
    kicker: string;
    desc: string;
    points: string[];
    tags: string[];
    links: ProjectLink[];
}

export type FeaturedProject = Project & {
    stats: { value: string; label: string }[];
    images: { src: string; alt: string; width: number; height: number }[];
}

export const featuredProject: FeaturedProject = {
    title: 'FFXIV Radar',
    kicker: 'Live · independent project · 2026',
    desc: 'A companion web app for Final Fantasy XIV players. Rare resources in the game appear for minutes at a time, on a clock and weather cycle of their own. FFXIV Radar works out what is available right now, where it is, and how long until the next one.',
    stats: [
        { value: '≈7,000', label: 'game records, searchable and filterable' },
        { value: '135', label: 'live timers on the in-game clock' },
        { value: '12', label: 'routes, from phone to desktop' },
        { value: '66', label: 'automated tests' },
    ],
    points: [
        'Modelled the in-game clock (one day lasts 70 real minutes) to drive live countdowns, replacing a lookup players did by hand.',
        'Built a Leaflet map for every zone, with switchable layers for gathering, fishing, hunts and points of interest.',
        'Wrote a Vercel serverless function that reads character data with Cheerio and caches it, so an outage upstream doesn’t take the page down.',
        'Wrote the core app from March to June 2026 (three commits note clean-up by Claude). From July I used Claude Code for the event, hunt and weather tables, weather-aware timing, tests, and an accessibility audit that closed 33 of 36 findings.',
    ],
    tags: ['Vue 3', 'TypeScript', 'Vite', 'Leaflet', 'Node.js', 'Cheerio', 'Sass', 'Vitest', 'Vercel'],
    links: [
        { label: 'Open the app', url: 'https://ffxivradar.space/eorzeaOverview' },
        { label: 'Source code', url: 'https://github.com/serdeljac/FFXIVRadarv2' },
    ],
    images: [
        { src: '/projects/ffxivradar-timers.jpg', alt: 'FFXIV Radar table of gathering nodes with live countdowns, filters and map coordinates', width: 1196, height: 480 },
        { src: '/projects/ffxivradar-map.jpg', alt: 'FFXIV Radar interactive zone map with marker layers for gathering, fishing and hunts', width: 1192, height: 640 },
    ],
}

export const otherProjects: Project[] = [
    {
        title: 'Taskco',
        kicker: 'In progress · deployment next',
        desc: 'A multi-user task manager with shared projects, roles and personal routines. I built it to learn backend engineering: I made the engineering decisions and logged the reasoning. Claude Code supplied the code. I typed, tested and committed it, except for most of the HTTP layer, the login code and parts of the front end, which it wrote directly.',
        points: [
            'PostgreSQL schema in 23 migrations, with the rules enforced by the database itself',
            'Express 5 REST API with 40+ endpoints, Zod validation and role-based access',
            'React front end with keyboard-accessible drag to reorder',
            '600+ tests across the API and the UI',
        ],
        tags: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Zod', 'Vitest', 'Docker'],
        links: [
            { label: 'Source code', url: 'https://github.com/serdeljac/Taskco' },
            { label: 'Design decisions', url: 'https://github.com/serdeljac/Taskco/blob/main/docs/design-decisions.md' },
        ],
    },
    {
        title: 'Client websites',
        kicker: 'Freelance · since 2018',
        desc: 'As a freelance web developer I build WordPress sites and turn designs into responsive pages, including client projects for web agencies.',
        points: [
            'Clients have included a mortgage brokerage, a financial advisory firm, a tax-document service, an author and a bridal hair and makeup studio',
            'WooCommerce child theme work for an electric-vehicle directory: custom post type, specification fields, search filters and currency conversion',
            'A cartoonist’s portfolio that loads its work from a JSON file, with a written guide to the format',
        ],
        tags: ['WordPress', 'PHP', 'WooCommerce', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'jQuery'],
        links: [],
    },
]

// One line under the project cards.
export const earlierProject = {
    text: 'Earlier: CrossEdge, a map and item guide in Vue 3 (2022 – 2023).',
    url: 'https://github.com/serdeljac/CrossEdge',
}

export const resumeUrl = '/Stjepan-Erdeljac-Resume.pdf';
