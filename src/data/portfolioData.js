export function calculateAge(dobString = '2006-12-22') {
  const dob = new Date(dobString);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age;
}

export const PERSONAL_INFO = {
  fullName: 'Pratyush Kumar Mishra',
  nickname: 'Piyush',
  dob: '22 December 2006',
  dobIso: '2006-12-22',
  personality: 'Introvert / Ambivert',
  education: 'First-year Technology student',
  university: 'Newton School of Technology, Rishihood University',
  email: 'kumarpratyush992@gmail.com',
  phone: '8101119531',
  githubUsername: 'pratyush992-code',
  githubUrl: 'https://github.com/pratyush992-code',
  instagramUsername: 'piyushhhh___.__',
  instagramUrl: 'https://www.instagram.com/piyushhhh___.__/',
  linkedinPlaceholder: 'LinkedIn Profile — Coming Soon',
};

export const TYPING_ROLES = [
  'First Year Tech Student',
  'Aspiring Developer',
  'Mountain Explorer',
  'Cricket Enthusiast',
  'Hip-Hop Listener',
  'Professional Overthinker',
];

export const ABOUT_MODES = [
  {
    id: 'introvert',
    title: 'Introvert Mode',
    badge: 'SOLO_RECHARGE',
    color: '#a855f7',
    short: 'Peace in my own space, late-night playlists, and deep thoughts.',
    detail: 'I genuinely enjoy my own company — headphones on, overthinking life, or diving into a new rabbit hole at 2 AM.',
  },
  {
    id: 'social',
    title: 'Social Mode',
    badge: 'SQUAD_ACTIVE',
    color: '#00d4ff',
    short: 'Ambivert energy unlocked when I am around the right people.',
    detail: 'Making new friends, spontaneous plans, inside jokes, and creating unforgettable memories with people who matter.',
  },
  {
    id: 'explorer',
    title: 'Explorer Mode',
    badge: 'MAP_ROAMING',
    color: '#00ff88',
    short: 'Mountains, cafés, regional food, and new horizons.',
    detail: 'Always ready to pack a bag for the hills — from McLeodganj to Tawang, the world is too big to stay in one place.',
  },
  {
    id: 'tech',
    title: 'Tech Mode',
    badge: 'DEV_LEARNING',
    color: '#38bdf8',
    short: 'Building, breaking, and learning code one step at a time.',
    detail: 'First-year student at Newton School of Technology exploring Python, Web Dev, Git, and Linux.',
  },
  {
    id: 'cricket',
    title: 'Cricket Mode',
    badge: 'KING_KOHLI_FAN',
    color: '#fbbf24',
    short: 'bleeding blue, chasing targets, and admiring Virat Kohli.',
    detail: 'Passion, consistency, aggression, and the hunger to improve — cricket is pure emotion.',
  },
  {
    id: 'music',
    title: 'Music Mode',
    badge: 'DHH_CULTURE',
    color: '#f43f5e',
    short: 'Desi Hip-Hop on loop, especially Seedhe Maut.',
    detail: 'Sharp lyricism, heavy 808s, and underground concert energy — DHH is the soundtrack to my daily grind.',
  },
];

export const EDUCATION_TIMELINE = [
  {
    period: 'Class 1 – 10',
    institution: 'Good Shepherd School',
    status: 'COMPLETED',
    description: 'Completed schooling till Class 10. Built the foundation, made lifelong memories, and discovered curiosity.',
    color: '#00ff88',
  },
  {
    period: 'Class 11 – 12',
    institution: 'Scottish Public School',
    status: 'COMPLETED',
    description: 'Completed Class 11 and Class 12. Navigated senior secondary academics and sharpened my focus toward technology.',
    color: '#00d4ff',
  },
  {
    period: 'Coaching Phase',
    institution: 'Unacademy, Kota',
    status: 'COMPLETED',
    description: 'Competitive examination preparation in Kota. Learned discipline, resilience, and how to handle pressure.',
    color: '#a855f7',
  },
  {
    period: 'Present (First Year)',
    institution: 'Newton School of Technology, Rishihood University',
    status: 'ACTIVE_QUEST',
    description: 'Currently pursuing first-year technology education — building fundamentals in programming, web development, and problem solving.',
    color: '#fbbf24',
  },
];

export const TECH_SKILLS = [
  { name: 'Python Programming', level: 55, tag: 'Exploring' },
  { name: 'HTML', level: 70, tag: 'Learning' },
  { name: 'CSS', level: 65, tag: 'Learning' },
  { name: 'JavaScript', level: 50, tag: 'Exploring' },
  { name: 'Git & GitHub', level: 55, tag: 'Practicing' },
  { name: 'Linux Terminal', level: 48, tag: 'Exploring' },
  { name: 'Problem Solving', level: 52, tag: 'Building' },
  { name: 'Web Development', level: 58, tag: 'Learning' },
];

export const SAMPLE_PROJECTS = [
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    badge: 'CONCEPT / IN PROGRESS',
    description: 'A futuristic personal website showcasing my identity, interests, and technical journey.',
    tech: ['React', 'CSS3', 'JavaScript', 'Framer Motion'],
    gradient: 'linear-gradient(135deg, #00ff88 0%, #00d4ff 100%)',
    github: 'https://github.com/pratyush992-code',
    demo: '#hero',
  },
  {
    id: 'python-mini',
    title: 'Python Mini Projects',
    badge: 'SAMPLE CONCEPT',
    description: 'Beginner programming challenges, logic builders, and problem-solving exercises in Python.',
    tech: ['Python', 'CLI', 'Logic'],
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #a855f7 100%)',
    github: 'https://github.com/pratyush992-code',
    demo: null,
  },
  {
    id: 'quiz-app',
    title: 'Interactive Quiz Application',
    badge: 'SAMPLE CONCEPT',
    description: 'A dynamic quiz application with randomized questions, countdown timer, and live scoring.',
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    gradient: 'linear-gradient(135deg, #fbbf24 0%, #f97316 100%)',
    github: 'https://github.com/pratyush992-code',
    demo: '#kohli-zone',
  },
  {
    id: 'terminal-utils',
    title: 'Terminal-Based Utilities',
    badge: 'SAMPLE CONCEPT',
    description: 'Small command-line tools built while learning Linux and terminal operations.',
    tech: ['Linux', 'Bash', 'Python'],
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    github: 'https://github.com/pratyush992-code',
    demo: '#tech-zone',
  },
  {
    id: 'mini-web',
    title: 'Mini Web Applications',
    badge: 'SAMPLE CONCEPT',
    description: 'Beginner HTML, CSS, and JavaScript experiments exploring UI interactions and layouts.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    github: 'https://github.com/pratyush992-code',
    demo: null,
  },
];

export const KOHLI_QUIZ_BANK = [
  {
    q: 'What is Virat Kohli’s famous jersey number for India and RCB?',
    options: ['18', '7', '10', '45'],
    answer: '18',
  },
  {
    q: 'Which IPL franchise has Virat Kohli represented since the inaugural 2008 season?',
    options: ['Royal Challengers Bengaluru', 'Mumbai Indians', 'Delhi Capitals', 'Chennai Super Kings'],
    answer: 'Royal Challengers Bengaluru',
  },
  {
    q: 'In which year did Virat Kohli captain India to victory in the ICC Under-19 Cricket World Cup?',
    options: ['2008', '2006', '2010', '2011'],
    answer: '2008',
  },
  {
    q: 'Against which team did Virat Kohli score his famous 183 in the 2012 Asia Cup?',
    options: ['Pakistan', 'Sri Lanka', 'Australia', 'Bangladesh'],
    answer: 'Pakistan',
  },
  {
    q: 'Which stadium witnessed Virat Kohli’s iconic 82* off 53 balls against Pakistan in the 2022 T20 World Cup?',
    options: ['Melbourne Cricket Ground (MCG)', 'Eden Gardens', 'Lord’s', 'Wankhede Stadium'],
    answer: 'Melbourne Cricket Ground (MCG)',
  },
  {
    q: 'How many runs did Virat Kohli score in the 2016 IPL season, setting an all-time single-season record?',
    options: ['973', '865', '1012', '798'],
    answer: '973',
  },
  {
    q: 'Against which country did Virat Kohli make his ODI debut in 2008?',
    options: ['Sri Lanka', 'Australia', 'England', 'South Africa'],
    answer: 'Sri Lanka',
  },
  {
    q: 'During the 2023 ODI World Cup, Virat Kohli broke Sachin Tendulkar’s record for the most ODI centuries. How many did he reach?',
    options: ['50', '49', '51', '48'],
    answer: '50',
  },
  {
    q: 'What is Virat Kohli’s famous nickname in world cricket?',
    options: ['King Kohli / Cheeku', 'Hitman', 'Captain Cool', 'Mr. 360'],
    answer: 'King Kohli / Cheeku',
  },
  {
    q: 'In which city was Virat Kohli born?',
    options: ['Delhi', 'Mumbai', 'Bengaluru', 'Chandigarh'],
    answer: 'Delhi',
  },
  {
    q: 'Which prestigious Indian civilian award was conferred upon Virat Kohli in 2017?',
    options: ['Padma Shri', 'Padma Bhushan', 'Bharat Ratna', 'Padma Vibhushan'],
    answer: 'Padma Shri',
  },
  {
    q: 'Under Virat Kohli’s Test captaincy, India won their first-ever Test series in which country in 2018–19?',
    options: ['Australia', 'England', 'South Africa', 'New Zealand'],
    answer: 'Australia',
  },
  {
    q: 'Which ICC tournament did India win in 2024 with Virat Kohli winning Player of the Match in the final?',
    options: ['ICC T20 World Cup 2024', 'ICC Champions Trophy 2025', 'ICC ODI World Cup 2023', 'WTC Final 2023'],
    answer: 'ICC T20 World Cup 2024',
  },
  {
    q: 'What is Virat Kohli’s highest individual score in Test cricket?',
    options: ['254*', '243', '235', '211'],
    answer: '254*',
  },
  {
    q: 'Who was Virat Kohli’s childhood cricket coach?',
    options: ['Rajkumar Sharma', 'Ramakant Achrekar', 'Gary Kirsten', 'Ravi Shastri'],
    answer: 'Rajkumar Sharma',
  },
];

export const DHH_QUIZ_BANK = [
  {
    q: 'Who are the two members of the iconic Desi Hip-Hop duo Seedhe Maut?',
    options: ['Encore ABJ & Calm', 'Raftaar & Ikka', 'KR$NA & Karma', 'Divine & Naezy'],
    answer: 'Encore ABJ & Calm',
  },
  {
    q: 'Which city is Seedhe Maut originally from?',
    options: ['New Delhi', 'Mumbai', 'Chandigarh', 'Pune'],
    answer: 'New Delhi',
  },
  {
    q: 'What is the name of Seedhe Maut’s critically acclaimed debut studio album released in 2018?',
    options: ['Bayaan', 'Nayaab', 'Lunch Break', 'Kohinoor'],
    answer: 'Bayaan',
  },
  {
    q: 'Which 2022 album by Seedhe Maut is widely considered a landmark in Desi Hip-Hop?',
    options: ['Nayaab', 'Tadipaar', 'Still Here', 'Punya Paap'],
    answer: 'Nayaab',
  },
  {
    q: 'What is the title of Seedhe Maut’s massive 30-track mixtape released in 2023?',
    options: ['Lunch Break', 'Kshama', '2 Ka Pahada', 'Sab Chahiye'],
    answer: 'Lunch Break',
  },
  {
    q: 'Which producer is famously associated with Seedhe Maut’s signature sound on Bayaan and Nayaab?',
    options: ['Sez on the Beat', 'Karan Kanchan', 'Umair', 'Stunnah Beatz'],
    answer: 'Sez on the Beat',
  },
  {
    q: 'What is the name of Seedhe Maut’s dedicated fanbase?',
    options: ['TBSM (Tera Bhai Seedhe Maut)', 'Awaam', 'Bantai', 'Gully Gang'],
    answer: 'TBSM (Tera Bhai Seedhe Maut)',
  },
  {
    q: 'Which track by Seedhe Maut features the iconic line "Namastute"?',
    options: ['Namastute', 'Nanchaku', '101', 'Khatta Flow'],
    answer: 'Namastute',
  },
  {
    q: 'Which artist collaborated with Seedhe Maut on the hit track "Khatta Flow"?',
    options: ['KR$NA', 'Divine', 'Badshah', 'MC Stan'],
    answer: 'KR$NA',
  },
  {
    q: 'What does DHH stand for in the Indian music scene?',
    options: ['Desi Hip-Hop', 'Delhi Hip-Hop', 'Dynamic Hip-Hop', 'Desi Heavy Harmony'],
    answer: 'Desi Hip-Hop',
  },
  {
    q: 'Which duo/artist is known for the track "Nanchaku" featuring MC Stan?',
    options: ['Seedhe Maut', 'Young Stunners', 'Prabh Deep', 'Rawal'],
    answer: 'Seedhe Maut',
  },
  {
    q: 'Encore ABJ’s real name is:',
    options: ['Abhijay Negi', 'Siddhant Sharma', 'Krishna Kaul', 'Vivian Fernandes'],
    answer: 'Abhijay Negi',
  },
  {
    q: 'Calm’s real name is:',
    options: ['Siddhant Sharma', 'Abhijay Negi', 'Ankit Singh', 'Rohan Cariappa'],
    answer: 'Siddhant Sharma',
  },
  {
    q: 'Which 2017 EP introduced Seedhe Maut to the underground DHH scene?',
    options: ['2 Ka Pahada', 'Class-Sikh', 'Kohinoor', 'Shanti'],
    answer: '2 Ka Pahada',
  },
  {
    q: 'Which Seedhe Maut track is famous for its rapid-fire verses and "101" title?',
    options: ['101', 'Do Guna', 'Pankh', 'MMM'],
    answer: '101',
  },
];

export const TRAVEL_DESTINATIONS = [
  {
    id: 'mcleodganj',
    name: 'MCLEODGANJ',
    region: 'Himachal Pradesh',
    coords: '32.2426° N, 76.3213° E',
    description:
      'One of my favourite places. Peaceful mountain views, beautiful landscapes, cosy cafés and the kind of atmosphere that makes you want to stay longer.',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80',
    highlights: ['Dharamkot Cafés', 'Triund Trail', 'Misty Mornings'],
  },
  {
    id: 'tawang',
    name: 'TAWANG',
    region: 'Arunachal Pradesh',
    coords: '27.5861° N, 91.8594° E',
    description:
      'A beautiful mountain destination that represents everything I love about travelling — breathtaking landscapes, peaceful surroundings and unforgettable experiences.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80',
    highlights: ['Sela Pass', 'High Altitude Lakes', 'Monastery Serenity'],
  },
];

export const TRAVEL_BUCKET_LIST = [
  'Spiti Valley, Himachal Pradesh',
  'Leh-Ladakh Road Trip',
  'Ziro Valley, Arunachal Pradesh',
  'Kasol & Tosh, Parvati Valley',
  'Rishikesh & Kedarkantha Trek',
];

export const REGIONAL_FOODS = [
  {
    dish: 'Litti Chokha',
    state: 'Bihar & Jharkhand',
    note: 'Smoky roasted wheat balls stuffed with sattu, served with spiced mashed brinjal & potato.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  },
  {
    dish: 'Himachali Siddu & Momos',
    state: 'Himachal Pradesh',
    note: 'Mountain comfort food — steamed stuffed bread with ghee and fiery chutney in cold hill weather.',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
  },
  {
    dish: 'Hyderabadi Biryani',
    state: 'Telangana',
    note: 'Aromatic basmati rice layered with rich spices, saffron, and slow-cooked perfection.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  },
  {
    dish: 'Chole Bhature',
    state: 'Delhi & North India',
    note: 'Crispy puffed bhature paired with tangy, spiced chickpeas — pure weekend energy.',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80',
  },
  {
    dish: 'Thukpa',
    state: 'Arunachal & Northeast',
    note: 'Warm, soulful Tibetan noodle soup that hits different in freezing mountain air.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
  },
  {
    dish: 'Masala Dosa',
    state: 'South India',
    note: 'Golden crispy crepe with spiced potato filling, coconut chutney, and hot sambar.',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
  },
];

export const MOVIES_AND_SERIES = [
  {
    title: 'Andhadhun',
    category: 'Psychological Thrillers',
    type: 'Movie',
    vibe: 'Mind-bending twists & dark humor',
  },
  {
    title: 'Drishyam',
    category: 'Suspense',
    type: 'Movie',
    vibe: 'Masterclass in alibi & tension',
  },
  {
    title: 'Asur',
    category: 'Indian Web Series',
    type: 'Web Series',
    vibe: 'Mythology meets forensic crime thriller',
  },
  {
    title: 'Paatal Lok',
    category: 'Crime Thrillers',
    type: 'Web Series',
    vibe: 'Gritty, raw investigative drama',
  },
  {
    title: 'Ratsasan',
    category: 'Mystery',
    type: 'Movie',
    vibe: 'Edge-of-the-seat psychological chase',
  },
  {
    title: 'Mirzapur / Sacred Games',
    category: 'Indian Web Series',
    type: 'Web Series',
    vibe: 'Iconic Indian crime sagas',
  },
];

export const RANDOM_QUOTES = [
  'An introvert with an explorer’s soul, a tech enthusiast with a gamer’s mindset.',
  'Passion, consistency, aggression and the hunger to improve. — Inspired by King Kohli',
  'The world is too big to stay in one place.',
  'Building, breaking, and learning — one commit at a time.',
  'My perfect night: a good thriller, good food, and zero disturbance.',
  'Different places, different cultures, different flavours. Always hungry for something new.',
];
