/**
 * The library catalogue. Facts come from Jerra, the project repositories, and
 * the live sites. Optional sections (motivation, contribution, plates) are left
 * out where nothing is confirmed, and the page skips them.
 *
 * `cover` drives the binding drawn by ProjectBook; its `title` overrides how a
 * long name breaks on the cover.
 */
export const shelves = [
  { id: 'web', name: 'Web Development' },
  { id: 'business', name: 'Business' },
  { id: 'academic', name: 'Academic' },
]

export const projects = [
  {
    slug: 'mohab',
    title: 'MoHab',
    shelves: ['web'],
    date: 'December 2025 – February 2026',
    credit: 'Solo project',
    featured: true,
    cover: { binding: 'sage', emblem: 'sunAndMoon' },
    summary:
      'A mood and habit tracker built around a daily journal, with a calendar of entries and insights into how moods and habits move together.',
    overview:
      'MoHab, short for mood and habit, brings a journal, a mood log, and a habit checklist onto one page per day. A calendar gathers the entries, and an insights page turns them into charts.',
    motivation:
      'It succeeds my earlier online bullet journal. I returned to the same idea to build a fuller version of it.',
    features: [
      'A calendar that opens the journal page for any day',
      'Ten illustrated moods to choose from, and habits to tick off',
      'Default habits that appear on every new entry',
      'Charts for mood trends, habit completion, and how the two relate',
      'Current streak, average mood, and best day of the week',
      'A resources page with reading and videos on wellbeing',
      'Light and dark themes',
    ],
    contribution: 'I designed and built the whole application.',
    technologies: ['React', 'Firebase', 'FullCalendar', 'Recharts'],
    live: 'https://moodhabit.netlify.app/',
    repo: 'https://github.com/bbJerr/mohab',
    plates: [
      { id: 'mohab-insights', caption: 'The insights page, shown with sample entries' },
      { id: 'mohab-journal', caption: 'A journal page, shown with a sample entry' },
      { id: 'mohab-calendar', caption: 'The calendar, shown with sample entries' },
    ],
  },
  {
    slug: 'snapstudy',
    title: 'SnapStudy',
    shelves: ['web'],
    date: 'August – October 2024',
    credit: 'Team of two',
    featured: true,
    cover: { binding: 'wine', emblem: 'cards' },
    summary:
      'A flashcard platform where students create card sets, browse them by category, and test themselves with timed quizzes.',
    overview:
      'SnapStudy lets students write their own flashcard sets, find sets made by others, and check what they remember with multiple-choice quizzes against the clock.',
    features: [
      'Create, edit, and delete flashcard sets',
      'Search by title or browse by subject',
      'Timed multiple-choice quizzes with results',
      'Comments that update in real time',
      'Profiles with an editable name and bio',
      'Admin tools for users, sets, and reported comments',
    ],
    contribution:
      'I worked mostly on the interface: the card, quiz, search, and profile pages, the animated backgrounds, loading states, and the mobile layout.',
    technologies: ['React', 'Firebase'],
    live: 'https://snap-study.netlify.app/',
    repo: 'https://github.com/schrodinger41/snapstudy',
    plates: [
      { id: 'snapstudy-home', caption: 'The home page, with subjects and recommended sets' },
      { id: 'snapstudy-sign-in', caption: 'Signing in' },
    ],
  },
  {
    slug: 'labulovetreasures',
    title: 'LabuLoveTreasures',
    shelves: ['web', 'business'],
    date: 'July – August 2025',
    credit: 'Team of two, for a client',
    featured: true,
    cover: { binding: 'rose', emblem: 'chest', title: 'LabuLove Treasures' },
    summary:
      'A client’s online shop for collectible figures, with a product catalogue, a cart, and order requests sent by email.',
    overview:
      'LabuLoveTreasures lets collectors browse figures by series, pick a variant, and send an order request to the shop. Prices and stock are kept up to date from an admin page.',
    features: [
      'A catalogue that filters by category and series',
      'Product pages with variants, price ranges, and a gallery',
      'A cart that respects available stock',
      'Order summaries with discounts, sent to the shop by email',
      'A protected admin page for prices and quantities',
    ],
    contribution:
      'I worked mostly on the storefront: the home, catalogue, and product pages, the cart, and the order summary.',
    technologies: ['React', 'Firebase', 'EmailJS'],
    live: 'https://labulovetreasures.netlify.app/',
    repo: 'https://github.com/bbJerr/labulovetreasures',
    plates: [
      { id: 'labulovetreasures-products', caption: 'The product catalogue' },
      { id: 'labulovetreasures-home', caption: 'The shop’s home page' },
    ],
  },
  {
    slug: 'convo',
    title: 'ConVo',
    shelves: ['web'],
    date: 'August – November 2024',
    credit: 'Lead developer, with small contributions from two others',
    cover: { binding: 'vellum', emblem: 'letters' },
    summary:
      'A real-time chat website. Enter the name of a room to talk with everyone else who is there.',
    overview:
      'ConVo keeps group chat simple: type a room name, and you are in a conversation with anyone else who entered the same one. Your rooms and their members stay listed for next time.',
    features: [
      'Messages that appear instantly for everyone in the room',
      'Typing indicators, with sound and pop-up alerts for new messages',
      'A list of joined rooms and their members, with the option to leave',
      'Sign-in by email or Google, with a pause after repeated failed attempts',
      'Profiles that other members can visit',
    ],
    contribution:
      'I built most of the application, including sign-in, the room list, typing status, and profiles. Two others contributed smaller pieces, among them the message notifications.',
    technologies: ['React', 'Firebase'],
    live: 'https://con-vo.netlify.app/',
    repo: 'https://github.com/bbJerr/ConVo',
    plates: [
      { id: 'convo-chat', caption: 'A conversation in progress, shown with sample messages' },
      { id: 'convo-rooms', caption: 'Joined rooms, shown with sample members' },
    ],
  },
  {
    slug: 'rae-angelas-delectables',
    title: 'Rae Angela’s Delectables',
    shelves: ['web', 'business'],
    date: 'June 2024',
    credit: 'Made for my mother’s catering business',
    cover: { binding: 'slate', emblem: 'cloche' },
    summary: 'A website for my mother’s catering business, presenting its services and menu.',
    overview:
      'A bright one-page site where customers can learn about the kitchen, see the services on offer, browse the menu, and find how to get in touch.',
    motivation:
      'I made it for my mother’s catering business, so that the food packages, packed meals, and catering services had a home online.',
    features: [
      'An introduction to the kitchen and its story',
      'Food packages, packed meals, and catering services',
      'A menu to browse',
      'Contact details in one place',
    ],
    technologies: ['React', 'JavaScript', 'CSS'],
    live: 'https://raeangelasdelectables.netlify.app/',
    repo: 'https://github.com/bbJerr/RaeAngelasDelectables',
    plates: [{ id: 'rae-angelas-home', caption: 'The home page' }],
  },
  {
    slug: 'brain-tease',
    title: 'Brain Tease',
    shelves: ['web'],
    date: 'August – September 2024',
    credit: 'Solo project',
    cover: { binding: 'mocha', emblem: 'crown' },
    summary: 'A trivia game on random topics, with a leaderboard.',
    overview:
      'Brain Tease asks one multiple-choice question after another, on any subject at all. Each correct answer adds a point to your place on the leaderboard.',
    features: [
      'Random questions drawn from the Open Trivia Database',
      'Instant feedback, with the right answer revealed',
      'The option to skip a question',
      'A leaderboard with medals for the top three',
      'Sign-in by email or Google, with a pause after repeated failed attempts',
    ],
    contribution: 'I designed and built the whole game.',
    technologies: ['React', 'Firebase'],
    live: 'https://brain-tease.netlify.app/',
    repo: 'https://github.com/bbJerr/brainTease',
    plates: [
      { id: 'brain-tease-question', caption: 'A question waiting for its answer' },
      { id: 'brain-tease-leaderboard', caption: 'The leaderboard, shown with sample players' },
    ],
  },
]

/** Smaller early pieces, listed without pages of their own. */
export const minorWorks = [
  {
    title: 'Meals on Wheels',
    shelves: ['web', 'academic'],
    summary: 'A meal delivery charity’s website, built by a team of five. I worked mostly on the UI and UX.',
    technologies: ['PHP', 'Blade', 'Bootstrap', 'CSS'],
    cloth: '#566b5e',
    repo: 'https://github.com/schrodinger41/merrymeals',
  },
  {
    title: 'Enomy Finances',
    shelves: ['web', 'academic'],
    summary: 'A financial services website with currency conversion and personalized investment plans.',
    technologies: ['Java', 'Spring', 'MySQL', 'Bootstrap'],
    cloth: '#a87680',
    repo: 'https://github.com/bbJerr/EnomyFinances',
  },
  {
    title: 'Used Car Sales Portal',
    shelves: ['web', 'academic'],
    summary: 'A website for selling, booking, and bidding on quality pre-owned vehicles.',
    technologies: ['Java', 'Spring', 'MySQL', 'Bootstrap'],
    cloth: '#5f7890',
    repo: 'https://github.com/bbJerr/UsedCarSales',
  },
  {
    title: 'Random Nyan Facts',
    shelves: ['web'],
    summary: 'A cat fact generator, and my very first API project.',
    technologies: ['React', 'CSS'],
    cloth: '#77645a',
    live: 'https://random-nyan-facts.netlify.app/',
    repo: 'https://github.com/bbJerr/catFacts',
  },
  {
    title: 'DoBu Martial Arts',
    shelves: ['web'],
    summary: 'A website for a martial arts gym, with its classes and schedule.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    cloth: '#7f515d',
    repo: 'https://github.com/bbJerr/DoBuWebsite',
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

export const shelfNames = (project) =>
  project.shelves.map((id) => shelves.find((shelf) => shelf.id === id).name).join(', ')
