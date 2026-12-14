export const PERSONAL_INFO = {
  name: 'Durga Eswari R',
  shortName: 'Durga Eswari',
  role: 'MERN Stack Web Developer',
  headline: 'MERN Stack Web Developer | MCA Student',
  summary:
    'MCA student (CGPA 8.17) with hands-on MERN stack experience, including a deployed full-stack temple tourism app with REST APIs, JWT authentication, and an admin dashboard. Passionate about building real-world, scalable web applications and exploring AI/IoT integrations.',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'durgaeswari975@gmail.com',
  phone: '+91 9894033895',
  github: 'https://github.com/durgaeswari97',
  linkedin: 'https://linkedin.com/in/durga-eswari-r',
  featuredLiveDemo: 'https://divine-trails-frontend.onrender.com',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Hackathon & Education', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'web',
    title: 'Web Development',
    accent: 'emerald',
    description: 'Full-stack MERN architecture, secure APIs, and responsive UI.',
    skills: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js (MERN)',
      'REST APIs',
      'JWT Authentication',
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'Mongoose',
      'Multer',
      'i18next',
      'Brevo & Fast2SMS API',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Deployment',
    accent: 'indigo',
    description: 'Version control, cloud hosting, managed databases, and mobile packaging.',
    skills: [
      'Git',
      'GitHub',
      'Render.com',
      'MongoDB Atlas',
      'Capacitor (Android)',
    ],
  },
  {
    id: 'ml',
    title: 'Programming & ML',
    accent: 'cyan',
    description: 'Computer vision, deep learning pipelines, and core programming.',
    skills: [
      'Python (OpenCV, Keras, Matplotlib)',
      'Java (Basics)',
      'Machine Learning (Basics)',
    ],
  },
  {
    id: 'iot',
    title: 'IoT & GenAI',
    accent: 'violet',
    description: 'Embedded sensor telemetry paired with local LLM inference.',
    skills: [
      'ESP32 & Sensors (Arduino)',
      'Ollama',
      'Llama 3.2 (Local AI)',
    ],
  },
];

export const PROJECT_FILTERS = ['All', 'Full-Stack MERN', 'AI & IoT'];

export const PROJECTS = [
  {
    id: 'divine-trails',
    title: 'Divine Trails – Temple & Hospitality App',
    badge: 'Featured Project',
    category: 'Full-Stack MERN',
    featured: true,
    liveUrl: 'https://divine-trails-frontend.onrender.com',
    githubUrl: 'https://github.com/durgaeswari97',
    techStack: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'JWT',
      'Multer',
      'i18next',
      'Leaflet & OSRM',
      'Capacitor (Android)',
      'Brevo & Fast2SMS',
      'Render',
    ],
    highlights: [
      'Built a full-stack multilingual (Tamil, English, Hindi) web and Android app for 10 Coimbatore temples using React, Node.js, Express, and MongoDB, packaged for Android via Capacitor.',
      'Developed REST APIs with JWT authentication, role-based access (Super Admin / Temple Admin), and a live facility-management dashboard.',
      'Implemented visitor requests with photo uploads (Multer), visitor feedback, and automated Email (Brevo) & SMS (Fast2SMS) notifications.',
      'Built an interactive Visit Planner (Leaflet, OpenStreetMap, OSRM), temple comparison tool, festival calendar, SOS contacts, and a rule-based chatbot; deployed on Render & MongoDB Atlas.',
    ],
  },
  {
    id: 'smart-fireworks',
    title: 'Smart Fireworks Safety Monitoring',
    badge: 'IoT + GenAI Team Project',
    category: 'AI & IoT',
    featured: false,
    liveUrl: null,
    githubUrl: 'https://github.com/durgaeswari97',
    techStack: [
      'ESP32 (Arduino)',
      'DHT11',
      'MQ-2 & MQ-135',
      'Flame Sensor',
      'OLED & Buzzer',
      'Python Server',
      'HTML / CSS / JS',
      'Ollama (Llama 3.2)',
    ],
    highlights: [
      'Engineered an ESP32 (Arduino) monitoring system with DHT11, MQ-2, MQ-135, and flame sensors checking storage rooms every 2 seconds with offline SAFE/WARNING/DANGER alerts via LEDs, buzzer, and OLED.',
      'Built a live web dashboard (Python server, HTML/CSS/JS) with real-time charts, sound alerts, and local Llama 3.2 (Ollama) safety recommendations.',
    ],
  },
  {
    id: 'facial-emotion',
    title: 'Real-Time Facial Emotion Detection',
    badge: 'Python • OpenCV • Keras',
    category: 'AI & IoT',
    featured: false,
    liveUrl: null,
    githubUrl: 'https://github.com/durgaeswari97',
    techStack: [
      'Python',
      'OpenCV',
      'Keras',
      'mini-XCEPTION CNN',
      'Haar Cascade',
      'FER-2013 (35K+)',
      'Matplotlib',
    ],
    highlights: [
      'Classified 7 facial emotions from webcam and images using a mini-XCEPTION CNN (trained on FER-2013, 35K+ images) and Haar Cascade, featuring live probability charts, emotion timeline, and FPS monitoring via Matplotlib.',
    ],
  },
];

export const EXPERIENCES = [
  {
    role: 'Front-End Development Intern',
    company: 'Pratinik Infotech',
    location: 'Online',
    period: 'Jun 2026 – Aug 2026',
    summary:
      'Built an interactive student quiz web application using HTML, CSS, and JavaScript.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    role: 'AI & Data Science Intern',
    company: 'Blue Pearl Technologies',
    location: 'Madurai',
    period: 'Jun 2026',
    summary:
      'Worked on data preprocessing, EDA, supervised/unsupervised ML, feature engineering, and model evaluation in Python.',
    tags: ['Python', 'EDA', 'Machine Learning', 'Feature Engineering'],
  },
  {
    role: 'Full Stack Development Intern',
    company: 'NoviTech R&D Pvt. Ltd.',
    location: 'Online',
    period: 'Dec 2025 – Jan 2026',
    summary:
      'Built an e-commerce store and portfolio website using React.js (JSX), HTML, CSS, JS, and learned Node.js, Express, MongoDB, and Git/GitHub workflows.',
    tags: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Git/GitHub'],
  },
  {
    role: 'Java On-the-Job Training',
    company: 'Unijac Technologies',
    location: 'Sivakasi',
    period: 'May 2024 – Jun 2024',
    summary:
      'Completed intensive Java training and built a Set Theory mini-project (union, intersection, complement).',
    tags: ['Java', 'OOP', 'Set Theory'],
  },
];

export const HACKATHON = {
  event: 'Smart India Hackathon (SIH) 2026',
  team: 'Team The Twisters Squad',
  status: 'Advanced to the Next Level',
  project: 'Cyclone AI (PS ID: SIH26070 – Disaster Management)',
  description:
    'Proposed an AI/ML system to detect, classify, and predict tropical cyclones using INSAT, IMD, and MOSDAC data.',
  stack: [
    'Python',
    'FastAPI',
    'React + Leaflet GIS',
    'PostgreSQL / PostGIS',
    'CNN / ViT',
    'XGBoost',
    'LSTM',
    'Explainable AI (SHAP, Grad-CAM)',
  ],
};

export const CERTIFICATIONS = [
  {
    title: 'Data Science Using Python',
    issuer: 'SWAYAM – Aligarh Muslim University',
    period: 'Jul – Oct 2025',
  },
  {
    title: 'Internship Certificates',
    issuer: 'Pratinik Infotech, Blue Pearl Technologies, NoviTech R&D, and Unijac Technologies',
    period: '2024 – 2026',
  },
];

export const EDUCATION = [
  {
    degree: 'MCA (Master of Computer Applications)',
    institution: 'Bharathiar University, Coimbatore',
    period: '2025 – 2027 (Pursuing)',
    score: 'CGPA: 8.17 (up to 2 semesters)',
  },
  {
    degree: 'B.Sc. Mathematics',
    institution: 'Ayya Nadar Janaki Ammal College, Sivakasi',
    period: 'Graduated 2025',
    score: 'Madurai Kamaraj University • First Class with Distinction',
  },
  {
    degree: 'HSC (12th) & SSLC (10th)',
    institution: 'SNG Girls Hr. Sec. School, Thiruthangal',
    period: 'Higher Secondary & Secondary',
    score: 'HSC: 92% • SSLC: 84%',
  },
];
