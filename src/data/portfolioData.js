export const PERSONAL_INFO = {
  name: 'Durga Eswari R',
  title: 'MERN Stack Web Development Intern',
  valueStatement:
    'Building full-stack MERN web applications and practical AI/IoT systems — MCA student open to MERN Stack internships.',
  objective:
    'MCA student (CGPA 8.17) with hands-on MERN stack experience, including a deployed full-stack temple tourism app with REST APIs, JWT authentication and an admin dashboard, plus an IoT + GenAI safety monitoring system. Seeking a MERN Stack internship to build real-world, scalable web applications and grow as a full-stack developer.',
  location: 'Coimbatore, Tamil Nadu',
  email: 'durgaeswari975@gmail.com',
  linkedin: 'https://www.linkedin.com/in/durga-eswari-r-1b4635349',
  github: 'https://github.com/durgaeswari97',
  portfolioUrl: 'https://durga-eswari-portfolio.onrender.com',
  resumeUrl: '/assets/Durga_Eswari_R_Resume.pdf',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Hackathon', href: '#hackathon' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const QUICK_FACTS = [
  { label: 'Degree', value: 'MCA Student (2025 – 2027)' },
  { label: 'Academic Score', value: 'CGPA 8.17' },
  { label: 'Location', value: 'Coimbatore, Tamil Nadu' },
  { label: 'Availability', value: 'Open to MERN Internships' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'web',
    title: 'Web Development',
    skills: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js (MERN)',
      'REST APIs',
      'JWT authentication',
      'HTML',
      'CSS',
      'JavaScript',
      'Mongoose',
      'Multer',
      'i18next',
      'Brevo API',
      'Fast2SMS API',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Deployment',
    skills: [
      'Git & GitHub',
      'Render.com',
      'MongoDB Atlas',
      'Capacitor (Android)',
      'Streamlit (app deployment)',
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    skills: [
      'Python (OpenCV, Keras, Matplotlib)',
      'Java (Basics)',
      'Machine Learning (Basics)',
    ],
  },
  {
    id: 'iot',
    title: 'IoT & GenAI',
    skills: [
      'ESP32 & sensors (Arduino)',
      'FastAPI',
      'WebSocket (Python)',
      'Ollama',
      'Llama 3.2 (local AI)',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'divine-trails',
    title: 'Divine Trails - Temple & Hospitality App',
    subtitle: 'MERN Stack',
    summary:
      'Multilingual web and Android app for 10 Coimbatore temples built with React, Node.js, Express, MongoDB, and Capacitor.',
    featured: true,
    image: '/assets/projects/divine-trails.svg',
    imageAlt: 'Divine Trails temple and hospitality application preview placeholder',
    liveUrl: 'https://divine-trails-frontend.onrender.com',
    githubUrl: null,
    note: null,
    techStack: [
      'React',
      'Node.js',
      'Express',
      'MongoDB Atlas',
      'JWT',
      'Multer',
      'i18next',
      'Capacitor',
      'Leaflet / OSRM',
      'Brevo & Fast2SMS',
      'Render',
    ],
    bullets: [
      'Full-stack multilingual (Tamil, English, Hindi) web and Android app for 10 Coimbatore temples using React, Node.js, Express and MongoDB; one React codebase packaged for Android with Capacitor.',
      'REST APIs with JWT authentication, role-based access (super admin / temple admin) and an admin dashboard where temple facilities are updated live.',
      'Visitor requests with photo uploads (Multer), visitor feedback, and email (Brevo) and SMS (Fast2SMS) notifications when a request is accepted or denied.',
      'Visit Planner (Leaflet, OpenStreetMap, OSRM), temple comparison, festival calendar, SOS contacts and a rule-based chatbot; frontend and backend deployed on Render with MongoDB Atlas.',
    ],
  },
  {
    id: 'fireworks-safety',
    title: 'Smart Fireworks Safety Monitoring',
    subtitle: 'IoT + GenAI, team project',
    summary:
      'ESP32 and FastAPI hazard monitoring dashboard with calibrated offline alarms and local Llama 3.2 safety guidance.',
    featured: false,
    image: '/assets/projects/fireworks-safety.svg',
    imageAlt: 'Smart Fireworks Safety Monitoring dashboard preview placeholder',
    liveUrl: 'https://fireworks-safety.onrender.com',
    githubUrl: 'https://github.com/durgaeswari97/fireworks-safety',
    note: 'Live demo uses simulated sensor data. The real system runs on an ESP32.',
    techStack: [
      'ESP32 (Arduino)',
      'DHT11',
      'MQ-2 & MQ-135',
      'Flame Sensor',
      'FastAPI',
      'WebSocket',
      'HTML / CSS / JS',
      'Ollama (Llama 3.2)',
      'Render',
    ],
    bullets: [
      'ESP32 (Arduino) with DHT11, MQ-2, MQ-135 and flame sensors checks the storage room every 2 seconds and shows SAFE / WARNING / DANGER on LEDs, buzzer and OLED using calibrated thresholds; alarms work even without Wi-Fi or AI.',
      'Real-time dashboard (FastAPI, WebSocket, HTML/CSS/JavaScript) with live charts, notifications, sound alarms and device-offline detection, fed by the ESP32 over Wi-Fi.',
      'Local Llama 3.2 (Ollama) for automatic safety advice and a staff Q&A chat; the code works out the verdict and limits, the model only explains them; rule-based fallback if AI is offline.',
      'Public demo on Render with a built-in data simulator (the live link shows simulated data); chat rate limiting; Wi-Fi credentials kept out of the repository.',
    ],
  },
  {
    id: 'facial-emotion',
    title: 'Real-Time Facial Emotion Detection',
    subtitle: 'Python, OpenCV, Keras',
    summary:
      'Webcam and image facial emotion classifier using a mini-XCEPTION CNN, Haar Cascade, and live Matplotlib charts.',
    featured: false,
    image: '/assets/projects/facial-emotion.svg',
    imageAlt: 'Real-Time Facial Emotion Detection application preview placeholder',
    liveUrl: 'https://face-emotion-predict.streamlit.app',
    githubUrl: null,
    note: null,
    techStack: [
      'Python',
      'OpenCV',
      'Keras',
      'mini-XCEPTION CNN',
      'Haar Cascade',
      'Matplotlib',
      'Streamlit',
    ],
    bullets: [
      'Classified 7 emotions from webcam and images with a mini-XCEPTION CNN (FER-2013, 35K+ images) and Haar Cascade.',
      'Added live probability charts, emotion timeline and FPS monitoring using Matplotlib.',
    ],
  },
];

export const EXPERIENCES = [
  {
    role: 'Front-End Development Intern',
    company: 'Pratinik Infotech',
    location: 'Online',
    period: '10 Jun 2026 - 9 Aug 2026',
    bullets: [
      'Built a quiz application for students using HTML, CSS and JavaScript.',
    ],
  },
  {
    role: 'AI & Data Science Intern',
    company: 'Blue Pearl Technologies',
    location: 'Madurai',
    period: '5 Jun 2026 - 27 Jun 2026',
    bullets: [
      'Data preprocessing, EDA, supervised and unsupervised ML, model evaluation and feature engineering using Python.',
    ],
  },
  {
    role: 'Full Stack Development Intern',
    company: 'NoviTech R&D',
    location: 'Online',
    period: '6 Dec 2025 - 6 Jan 2026',
    bullets: [
      'Built real-world apps (e-commerce store, portfolio website) with HTML, CSS, JavaScript and React.js (JSX).',
      'Learned MERN fundamentals (Node.js, Express.js, MongoDB connection) and Git & GitHub version control.',
    ],
  },
  {
    role: 'Java On-the-Job Training',
    company: 'Unijac Technologies',
    location: 'Sivakasi',
    period: '20 May 2024 - 18 Jun 2024',
    bullets: [
      'Learned Java fundamentals in 15 working days; built a set theory mini-project (union, intersection, complement).',
    ],
  },
];

export const HACKATHON = {
  event: 'Smart India Hackathon 2026',
  team: 'Team The Twisters Squad',
  status: 'Advanced to the next level',
  project: 'Cyclone AI (PS ID SIH26070, Disaster Management)',
  description:
    'Proposed an AI/ML system to detect, classify and predict tropical cyclones from INSAT, IMD and MOSDAC data.',
  stack: [
    'Python',
    'FastAPI',
    'React + Leaflet GIS',
    'PostgreSQL/PostGIS',
    'CNN/ViT',
    'XGBoost',
    'LSTM',
    'Explainable AI (SHAP, Grad-CAM)',
  ],
};

export const EDUCATION = [
  {
    degree: 'MCA',
    institution: 'Bharathiar University, Coimbatore',
    period: '2025 - 2027 (pursuing)',
    details: 'CGPA 8.17 (up to 2 semesters)',
  },
  {
    degree: 'B.Sc. Mathematics',
    institution: 'Ayya Nadar Janaki Ammal College, Sivakasi',
    period: 'Graduated 2025',
    details: 'Madurai Kamaraj University, First Class with Distinction',
  },
  {
    degree: 'HSC (12th) & SSLC (10th)',
    institution: 'SNG Girls Hr. Sec. School, Thiruthangal',
    period: 'Secondary & Higher Secondary',
    details: 'HSC (12th) 92% and SSLC (10th) 84%',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Data Science Using Python',
    issuer: 'SWAYAM, Aligarh Muslim University',
    period: 'Jul-Oct 2025',
  },
  {
    title: 'Internship certificates',
    issuer: 'Pratinik, Blue Pearl Technologies, NoviTech R&D, Unijac Technologies',
    period: '2024 - 2026',
  },
];
