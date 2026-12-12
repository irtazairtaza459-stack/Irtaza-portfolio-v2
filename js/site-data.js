/**
 * ============================================================
 *  SITE DATA — Edit your info here
 * ============================================================
 *  Change name, email, skills, projects etc. in this one file.
 * ============================================================
 */
window.SITE = {
  name: 'Irtaza',
  firstName: 'Irtaza',
  role: 'Commerce Student & Web Enthusiast',
  tagline: "I'm a Commerce student learning to build websites. Simple design, clean code and consistent practice — that's my approach.",
  location: 'Karachi, Pakistan',
  email: 'irtazairtaza459@gmail.com',
  // Add your phone number here if you want it shown (e.g. '+92 300 1234567')
  phone: '',
  availability: 'Available for new projects and collaboration',
  educationShort: 'Commerce 12th — 2024 to 2026',

  // Social links (set url to '' to hide)
  socials: [
    { label: 'GitHub', url: 'https://github.com/irtazairtaza459-stack', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/irtaza-undefined-07342842a', icon: 'linkedin' },
    { label: 'Email', url: 'mailto:irtazairtaza459@gmail.com', icon: 'email' }
  ],

  stats: [
    { value: '12th', label: 'Commerce student' },
    { value: '1', label: 'Live project' },
    { value: '3', label: 'Months of practice' },
    { value: '100%', label: 'Curiosity' }
  ],

  // level: 0-100. category: 'commerce' or 'it'
  skills: [
    { name: 'Accounting', level: 92, category: 'commerce', note: 'Journal, ledger, trial balance and final accounts' },
    { name: 'Business Studies', level: 88, category: 'commerce', note: 'Business types, management and marketing basics' },
    { name: 'Economics', level: 84, category: 'commerce', note: 'Demand, supply, markets and price basics' },
    { name: 'Statistics', level: 79, category: 'commerce', note: 'Data, averages, graphs and simple analysis' },
    { name: 'MS Excel', level: 24, category: 'it', note: 'Sheets, formulas and simple reports' },
    { name: 'HTML5', level: 22, category: 'it', note: 'Page structure, forms and semantic tags' },
    { name: 'CSS3', level: 18, category: 'it', note: 'Flexbox, Grid and responsive layouts' },
    { name: 'JavaScript', level: 12, category: 'it', note: 'DOM, events and simple logic' },
    { name: 'Git & GitHub', level: 10, category: 'it', note: 'Commits, pushes and managing repositories' },
    { name: 'Node.js & Express', level: 8, category: 'it', note: 'Routes, forms and sessions (currently learning)' }
  ],

  projects: [
    {
      title: 'DoseIQ',
      desc: 'A medication safety app for Pakistan. It scans a prescription photo, identifies the medicine, and explains drug interactions, timing, missed doses and emergency alerts in Urdu and English. Built for the Alibaba Cloud AI Hackathon Pakistan 2026.',
      tech: ['Node.js', 'Express', 'React', 'Vite', 'Tesseract.js', 'Web Speech API'],
      image: 'images/project-doseiq.svg',
      link: 'https://doseiq-black.vercel.app',
      repo: 'https://github.com/irtazairtaza459-stack/Doseiq',
      featured: true
    }
  ],

  education: [
    {
      title: 'Intermediate — Commerce (12th)',
      place: 'National Government College, Karachi',
      period: '2024 – 2026',
      detail: 'Focused on Accounting, Business Studies, Economics and Statistics while learning web development on my own.'
    },
    {
      title: 'Matriculation',
      place: 'Al Badar Higher Secondary School, Karachi',
      period: '2022 – 2024',
      detail: 'Science group. This is where I first discovered computers and the internet.'
    }
  ],

  journey: [
    { year: '2023', title: 'First look at code', detail: 'Watched an HTML video on YouTube and wrote my name in the browser. That was the start.' },
    { year: '2024', title: 'Started 11th — Commerce', detail: 'Accounting and Business Studies made numbers and logic feel comfortable.' },
    { year: '2025', title: 'CSS and JavaScript', detail: 'Built responsive layouts, animations and small JavaScript projects.' },
    { year: '2026', title: 'Backend + this portfolio', detail: 'Learned Node.js, Express and a login system. This website is the result of that practice.' }
  ],

  values: [
    { title: 'Keep it simple', detail: 'Fewer things, done well. Whether it is design or code, clarity comes first.' },
    { title: 'Learn a little every day', detail: 'No big jumps, just 30 minutes a day. Consistency is real speed.' },
    { title: 'Honest work', detail: 'I show what I know, and I am learning what I do not.' }
  ],

  // ---- CONTACT FORM SETTINGS ----
  // Messages are sent to this email via FormSubmit (goes to your Gmail inbox).
  formSubmitEmail: 'irtazairtaza459@gmail.com',

  // Optional: Supabase (messages also saved to a table). Leave empty to skip.
  // 1. Create a project at https://supabase.com
  // 2. Create a table named "messages" with columns:
  //    id (int8, identity, primary key), name (text), email (text),
  //    subject (text), message (text), created_at (timestamptz default now())
  // 3. Enable Row Level Security and add an INSERT policy for anon.
  // 4. Paste your project URL and anon key below.
  supabaseUrl: 'https://yhvwjbtmcpqfefzjmsix.supabase.co',
  supabaseAnonKey: 'sb_publishable_ocVEl6J6bl8QdAmsLqED7A_GecKltNC'
};
