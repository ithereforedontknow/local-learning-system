import type { Stage, StageId, Subject, Topic } from '../types'

export const STAGES: Stage[] = [
  { id: 'elementary', label: 'Elementary', blurb: 'Ages 6–11' },
  { id: 'middle', label: 'Middle School', blurb: 'Ages 12–14' },
  { id: 'high', label: 'High School', blurb: 'Ages 15–18' },
  { id: 'college', label: 'College', blurb: 'General adult learning' },
]

export const STAGE_IDS: StageId[] = STAGES.map((s) => s.id)

export function stageLabel(id: StageId): string {
  return STAGES.find((s) => s.id === id)?.label ?? id
}

/*
 * Curated topic map. Topics are intentionally the "essentials" for an
 * average person, so the math track stops at everyday math and statistics.
 * To add a subject, append an entry here; ids must stay stable because
 * saved progress refers to them.
 */
export const SUBJECTS: Subject[] = [
  {
    id: 'english',
    name: 'English & Writing',
    icon: 'BookOpen',
    blurb: 'Reading, grammar, and clear writing.',
    stages: {
      elementary: ['Phonics and Sounds', 'Reading Short Stories', 'Nouns, Verbs and Adjectives', 'Writing Complete Sentences', 'Spelling Patterns'],
      middle: ['Main Idea and Details', 'Parts of Speech in Depth', 'Writing Paragraphs', 'Figurative Language', 'Research and Summarizing'],
      high: ['Essay Structure', 'Grammar and Punctuation', 'Analyzing Literature', 'Persuasive Writing', 'Citing Sources'],
      college: ['Academic Writing', 'Critical Reading', 'Argument and Logical Fallacies', 'Writing Clearly at Work', 'Public Speaking'],
    },
  },
  {
    id: 'math',
    name: 'Everyday Math',
    icon: 'Calculator',
    blurb: 'Numbers you actually use, up to practical statistics.',
    stages: {
      elementary: ['Counting and Place Value', 'Addition and Subtraction', 'Multiplication and Division', 'Fractions Basics', 'Measuring Time and Money'],
      middle: ['Decimals and Percentages', 'Ratios and Proportions', 'Negative Numbers', 'Intro to Algebra', 'Area and Volume'],
      high: ['Linear Equations', 'Geometry Essentials', 'Probability Basics', 'Data and Graphs', 'Exponents and Roots'],
      college: ['Descriptive Statistics', 'Reading Statistics in the News', 'Interest and Loan Math', 'Estimation and Reasoning', 'Logic and Problem Solving'],
    },
  },
  {
    id: 'science',
    name: 'Science',
    icon: 'FlaskConical',
    blurb: 'How living things, matter, and the universe work.',
    stages: {
      elementary: ['Living and Non-living Things', 'Plants and Animals', 'Weather and Seasons', 'States of Matter', 'The Solar System'],
      middle: ['Cells and Life', 'Ecosystems', 'Forces and Motion', 'Earth and Its Layers', 'Energy and Heat'],
      high: ['Chemistry Basics', 'Genetics and Evolution', 'Electricity and Magnetism', 'Climate and Environment', 'The Scientific Method'],
      college: ['How Vaccines and Medicine Work', 'Evaluating Scientific Claims', 'Energy and Sustainability', 'The Human Brain', 'Astronomy and Cosmology'],
    },
  },
  {
    id: 'history',
    name: 'History',
    icon: 'Landmark',
    blurb: 'The events and ideas that shaped the world.',
    stages: {
      elementary: ['What Is History?', 'Ancient Civilizations', 'Explorers and Maps', 'Community Heroes', 'Timelines and Calendars'],
      middle: ['Ancient Greece and Rome', 'The Medieval World', 'Age of Exploration', 'Colonization and Independence', 'The Industrial Revolution'],
      high: ['World War I', 'World War II', 'The Cold War', 'Decolonization', 'Modern Asia-Pacific'],
      college: ['How Historians Work', 'Rise of Nations and Empires', 'Revolutions Compared', 'Globalization', 'Memory, Media and Propaganda'],
    },
  },
  {
    id: 'geography',
    name: 'Geography',
    icon: 'Globe',
    blurb: 'Places, maps, climates, and people.',
    stages: {
      elementary: ['Continents and Oceans', 'Reading a Map', 'Landforms', 'Countries and Capitals', 'Our Home Region'],
      middle: ['Climate Zones', 'Population and Cities', 'Natural Resources', 'Rivers and Mountains', 'Cultures of the World'],
      high: ['Plate Tectonics', 'Migration', 'Trade and Economies', 'Natural Disasters', 'Geopolitics Basics'],
      college: ['Modern Mapping and GIS', 'Urbanization', 'Climate Change and Regions', 'Food and Water Security', 'Borders and Conflict'],
    },
  },
  {
    id: 'civics',
    name: 'Civics & Economics',
    icon: 'Scale',
    blurb: 'How societies, governments, and markets work.',
    stages: {
      elementary: ['Rules and Fairness', 'Community Helpers', 'Needs and Wants', 'Voting Basics', 'Being a Good Citizen'],
      middle: ['Branches of Government', 'Rights and Responsibilities', 'Supply and Demand', 'Money and Banks', 'Taxes'],
      high: ['Constitutions', 'Elections and Parties', 'Inflation and Jobs', 'Trade and Markets', 'Law and Courts'],
      college: ['How Policy Is Made', 'Media Literacy', 'Economic Systems', 'Global Institutions', 'Ethics and Public Life'],
    },
  },
  {
    id: 'finance',
    name: 'Personal Finance',
    icon: 'Wallet',
    blurb: 'Earn, save, borrow, and invest sensibly.',
    stages: {
      elementary: ['What Money Is', 'Saving vs Spending', 'Earning Money', 'Sharing and Giving', 'Simple Budgets'],
      middle: ['Budgeting Needs vs Wants', 'Banking Basics', 'Compound Interest Intro', 'Online Money Safety', 'Setting Savings Goals'],
      high: ['Credit and Debt', 'Income Taxes', 'Insurance Basics', 'Your First Paycheck', 'Investing 101'],
      college: ['Building a Real Budget', 'Loans and Mortgages', 'Retirement Accounts', 'Avoiding Scams', 'Negotiating Salary and Prices'],
    },
  },
  {
    id: 'tech',
    name: 'Computers & Technology',
    icon: 'Laptop',
    blurb: 'Digital skills for everyday life and work.',
    stages: {
      elementary: ['Parts of a Computer', 'Typing and Mouse Skills', 'Staying Safe Online', 'Kinds of Files', 'What Is the Internet?'],
      middle: ['Searching Smartly', 'Email and Etiquette', 'Spreadsheet Basics', 'Passwords and Privacy', 'Intro to Coding Ideas'],
      high: ['How the Internet Works', 'Your Digital Footprint', 'Data and Algorithms', 'Presentation Tools', 'Intro to AI'],
      college: ['Spotting Misinformation', 'Cybersecurity Habits', 'Automation for Everyday Work', 'AI Tools and Their Limits', 'Data Privacy Laws'],
    },
  },
  {
    id: 'health',
    name: 'Health & Wellbeing',
    icon: 'HeartPulse',
    blurb: 'Looking after your body and mind.',
    stages: {
      elementary: ['Healthy Foods', 'Washing and Hygiene', 'Sleep and Rest', 'Exercise and Play', 'Feelings and Friends'],
      middle: ['Reading Nutrition Labels', 'Growing and Changing Bodies', 'Stress and Emotions', 'First Aid Basics', 'Healthy Relationships'],
      high: ['Mental Health Basics', 'Substance Awareness', 'Fitness Planning', 'Sleep Science', 'Reading Health News'],
      college: ['Preventive Care', 'Managing Stress and Burnout', 'Nutrition Myths', 'Understanding Medical Information', 'Building Lasting Habits'],
    },
  },
]

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const cache = new Map<string, Topic[]>()

/** Ordered topics for a subject, elementary first. */
export function topicsFor(subjectId: string): Topic[] {
  const hit = cache.get(subjectId)
  if (hit) return hit
  const subject = SUBJECTS.find((s) => s.id === subjectId)
  const list: Topic[] = subject
    ? STAGE_IDS.flatMap((stage) =>
        subject.stages[stage].map((title) => ({
          id: `${subject.id}:${stage}:${slug(title)}`,
          slug: slug(title),
          subjectId: subject.id,
          stage,
          title,
        })),
      )
    : []
  cache.set(subjectId, list)
  return list
}

export function getSubject(id: string): Subject | undefined {
  return SUBJECTS.find((s) => s.id === id)
}

export function getTopic(subjectId: string, topicId: string): Topic | undefined {
  return topicsFor(subjectId).find((t) => t.id === topicId)
}
