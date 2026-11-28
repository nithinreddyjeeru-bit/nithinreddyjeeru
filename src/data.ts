export const links = ['Work', 'About', 'Playground', 'Contact']
export const SITE = { name: 'Nithin Reddy', email: 'nithinreddyjeeru@gmail.com', phone: '7416777852' }
export const asset = (name: string) => `/assets/${name}`

export const projects = [
  { slug: 'charmila-computers', title: 'Charmila Computers', type: 'Retail & technology', cover: 'charmila-featured.png', url: 'http://charmilacomputers.in/', summary: 'Computer sales, service and custom PC builds under one roof.', overview: 'A digital storefront for an Andhra Pradesh computer business. The site introduces ready-made systems and components alongside hardware upgrades, repairs and custom builds.' },
  { slug: 'bhima-print-solutions', title: 'Bhima Print Solutions', type: 'Print & personalisation', cover: 'bhima-featured.png', url: 'https://bhimaprintsolutions.in/', summary: 'A custom print catalogue for a Visakhapatnam print shop.', overview: 'Bhima Print Solutions brings its print samples online, from personalised mugs and T-shirts to corporate gifts. Visitors can explore the range and take their order directly to WhatsApp.' },
  { slug: 'sd-classic-interiors', title: 'SD Classic Interiors', type: 'Interiors & architecture', cover: 'sd-classic-featured.png', url: 'https://www.sdclassicinteriors.com/', summary: 'An online home for an interior design studio in Visakhapatnam.', overview: 'A studio website presenting residential interiors, commercial projects and specialised décor. The studio brings its services and design identity together in one place.' },
  { slug: 'anmol-anuragi', title: 'Anmol Anuragi', type: 'Creative portfolio', cover: 'anmol-featured.png', url: 'https://anmol-anuragi.vercel.app/', summary: 'A personal portfolio for video editor Anmol Anuragi.', overview: 'Anmol’s portfolio puts his editing work and personal style in focus. Visitors can explore his work, connect through his creative channels and book a conversation.' }
]
export type Project = typeof projects[number]

export const process = [
  { n: '01', t: 'Discover', d: 'Listen to the brief and understand who it serves.' },
  { n: '02', t: 'Research', d: 'Gather references and map the content.' },
  { n: '03', t: 'Ideate', d: 'Sketch directions and explore the possibilities.' },
  { n: '04', t: 'Design', d: 'Shape the layout, type and interactions.' },
  { n: '05', t: 'Develop', d: 'Build the experience and test it across screens.' },
  { n: '06', t: 'Launch', d: 'Ship the site, listen and keep refining.' }
]
export const skills = [
  { title: 'Design', icon: 'pen', items: [['Figma', 'Fg'], ['Photoshop', 'Ps'], ['Illustrator', 'Ai'], ['After Effects', 'Ae']] },
  { title: 'AI Tools', icon: 'sparkles', items: [['ChatGPT', 'GPT'], ['Claude', 'Cl'], ['Gemini', 'Ge'], ['Cursor', 'Cu'], ['GitHub Copilot', 'Co']] },
  { title: '3D & Hardware', icon: 'box', items: [['Fusion 360', 'F3'], ['Blender', 'Bl'], ['Arduino', 'Ar'], ['ESP32', 'Es']] }
]
export const timeline = [
  { t: 'Google Student Ambassador 2026', d: 'Representing the student community at ANITS.' },
  { t: 'ANITS E-Cell — Joint Secretary', d: 'Organising events and supporting student-led startup initiatives.' },
  { t: 'National Entrepreneurship Challenge', d: 'Taking part in NEC 2026 with E-Cell IIT Bombay.' }
]
