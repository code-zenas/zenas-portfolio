// all my site data is here

export const stats = [
  { value: '4.0', label: 'SNHU GPA' },
  { value: '2', label: "Bachelor's degrees*" },
  { value: 'Secret', label: 'DoD clearance, active' },
  { value: '20+', label: 'Projects on GitHub' },
];

export const storyChapters = [
  {
    year: '2022',
    badges: [{ icon: '🎓', label: 'IIC / LMU' }, { icon: '💻', label: 'Suktas' }],
    title: '🇳🇵 Itahari, Nepal — where it started',
    text: 'Started my B.S. in Computing at Itahari International College (London Metropolitan University) while working as a web developer at Suktas — learning by shipping real client websites, not just coursework.',
  },
  {
    year: '2023',
    badges: [{ icon: '🏆', label: 'Hackathon Winner' }, { icon: '🎤', label: 'Futurama IoT' }],
    title: '🏆 Hackathon winner & IoT presenter',
    text: 'Won the IIC Quest Hackathon, presented IoT work at Futurama 2023, and interned as a full-stack developer at ING Skill Academy in Kathmandu.',
  },
  {
    year: '2024',
    badges: [{ icon: '🛰️', label: 'Astrobot Rover' }, { icon: '✈️', label: 'Moved to USA' }],
    title: '🛰️ Astrobot Rover + a new country',
    text: 'Graduated with Upper Second Class Honours after building the Astrobot Rover — a sensor rover streaming live telemetry to a React + Django platform. Then moved to the United States and started over in Houston, Texas.',
  },
  {
    year: '2025',
    badges: [{ icon: '🎖️', label: 'Army Reserve' }, { icon: '🇺🇸', label: 'U.S. Citizen' }, { icon: '🛡️', label: 'Secret Clearance' }],
    title: '🎖️ U.S. Army Reserve & American citizen',
    text: 'Enlisted as a Petroleum Supply Specialist (92F), graduated as Honor Graduate at both Basic Training and AIT, earned an active DoD Secret clearance, and naturalized as a U.S. citizen at Fort Jackson on July 16, 2025.',
  },
  {
    year: '2026',
    badges: [{ icon: '🎓', label: 'SNHU 4.0' }, { icon: '🛒', label: 'Walmart' }, { icon: '🏭', label: 'Molex' }],
    title: '🎓 SNHU 4.0, Molex, and building in public',
    text: 'Now in Killeen, Texas: B.S. Computer Science at SNHU with a 4.0 GPA (100% funded through Walmart Live Better U), full-time at Molex, IBM + Google certificates done — and this website, deployed from GitHub, as proof of work.',
  },
  {
    year: 'Next',
    badges: [{ icon: '🚀', label: 'Remote Tech Role' }, { icon: '🔐', label: 'M.S. Cyber Security' }],
    title: '🚀 Remote tech role + M.S. Cyber Security',
    text: "The goal: a remote IT / software / cybersecurity role where I ship real products, and a master's in Cyber Security. If you're hiring — this site is my interview before the interview.",
  },
];

export const skillGroups = [
  {
    title: '💻 Full-Stack Development',
    text: 'End-to-end web apps: responsive frontends, REST APIs, authentication, and databases.',
    tags: ['React', 'JavaScript', 'Django', 'Python', 'Java', 'C++', 'MySQL', 'HTML/CSS/SCSS', 'Git & GitHub'],
  },
  {
    title: '🤖 AI & Data',
    text: 'Google AI and Google Data Analytics certified. I use AI tools daily in my development workflow — code generation, debugging, documentation, and data analysis — and verify every output before it ships.',
    tags: ['Google AI Certificate', 'Prompt Engineering', 'AI-Assisted Development', 'Data Analytics', 'SQL', 'Excel'],
  },
  {
    title: '🛰️ IoT & Robotics',
    text: 'Sensor systems and robots that talk to the cloud: NodeMCU telemetry, obstacle avoidance, environmental monitoring dashboards.',
    tags: ['NodeMCU / ESP8266', 'Arduino', 'Sensors (DHT11, UV, Soil)', 'Raspberry Pi', 'Robotics'],
  },
  {
    title: '🛡️ IT & Security Mindset',
    text: 'Army-trained discipline with an active Secret clearance. Cybersecurity and ethical-hacking interest, pursuing an M.S. in Cyber Security.',
    tags: ['DoD Secret Clearance', 'Cybersecurity', 'Microsoft 365', 'Troubleshooting'],
  },
];

export const featuredProject = {
  title: '🛰️ Astrobot Rover — IoT Exploration Platform',
  text: 'My final-year project: a rocker-bogie rover with ultrasound obstacle avoidance, soil-moisture / UV / DHT11 sensors, a robotic arm, and cameras. Sensor data streams via NodeMCU into a full-stack React + Django + MySQL platform with a live telemetry dashboard. Presented at Futurama 2023.',
  tags: ['React', 'Django', 'MySQL', 'NodeMCU', 'Robotics'],
  live: 'https://astro-rover.netlify.app/',
  code: 'https://github.com/code-zenas/Astrobot-Rover',
};

export const projects = [
  {
    title: '🔍 Zenas Vision — Final Vision Inspection',
    text: 'My own camera inspection station for connector parts, built from my manufacturing experience. It checks epoxy level, FOD, shell cleanliness on both sides, and pin/socket count with positions — one part or many parts in a single photo, with a focus view that darkens everything except the part. Demo login: zenas / zenas.',
    tags: ['React', 'SCSS', 'Computer Vision', 'Manufacturing'],
    live: 'https://zenas-vision.netlify.app/',
    code: 'https://github.com/code-zenas/zenas-vision',
  },
  {
    title: '🛒 E-Commerce Website',
    text: 'Full-stack online store built with Django/Python — product catalog, cart, and order flow.',
    tags: ['Python', 'Django'],
    code: 'https://github.com/code-zenas/E-commerce_Website',
  },
  {
    title: '🌿 Paradise Nursery',
    text: 'React + Redux shopping-cart app for browsing houseplants and managing quantities dynamically.',
    tags: ['React', 'Redux'],
    code: 'https://github.com/code-zenas/paradise-nursery',
  },
  {
    title: '🤖 Robotics Collection',
    text: 'Obstacle-avoiding robot, line-following robot, remote-control car, walking piano, and an Iron Man helmet — C++/Arduino builds.',
    tags: ['C++', 'Arduino'],
    code: 'https://github.com/code-zenas/Obstacle-Avoiding-Robot',
  },
  {
    title: '🏫 IIC Clone & College Sites',
    text: 'College website clones and institutional sites built with React and SCSS — layout, components, and responsive design practice.',
    tags: ['React', 'SCSS'],
    code: 'https://github.com/code-zenas/IIC-Clone',
  },
  {
    title: '🚗 Vehicle & Transport Systems',
    text: 'Vehicle buy/sell/rent, online transportation, and mobile-store systems — CRUD apps with real data models.',
    tags: ['Java', 'Web Apps'],
    code: 'https://github.com/code-zenas/Online-Vehicle-System',
  },
  {
    title: '🏆 IIC Quest Hackathon — Winner',
    text: 'Winning hackathon build (June 2023), plus a robotics competition runner-up finish and an IoT presentation at Futurama 2023.',
    tags: ['Hackathon', 'Team Build'],
    code: 'https://github.com/code-zenas/Hackathon',
  },
];

export const experience = [
  {
    when: 'Aug 2026 — Present',
    title: 'Assembler — Molex, Georgetown, TX',
    text: 'Full-time manufacturing role at a Koch company, building electronic interconnect products to quality standards on a production team.',
  },
  {
    when: 'Mar 2025 — Present',
    title: 'Petroleum Supply Specialist (92F), E-4 — U.S. Army Reserve, Fort Hood',
    text: 'Honor Graduate at Basic Combat Training and AIT. Active DoD Secret clearance. Fuel operations, accountability, and team leadership under pressure.',
  },
  {
    when: 'Nov 2024 — Present',
    title: 'Customer Service Associate — Walmart, Killeen, TX',
    text: 'Front-end customer service, transactions, and problem resolution in a high-volume retail environment.',
  },
  {
    when: 'May 2022 — May 2023',
    title: 'Web Developer — Suktas, Biratnagar, Nepal',
    text: 'Built and maintained client websites with modern frontend tooling, improving performance and user engagement.',
  },
  {
    when: 'Jun — Sep 2023',
    title: 'Full-Stack Developer Intern — ING Skill Academy, Kathmandu',
    text: 'Developed full-stack features across frontend and backend in an agile team environment.',
  },
];

export const education = [
  {
    title: '🎓 B.S. Computer Science — SNHU',
    text: 'Software Engineering concentration · GPA 4.0 · Expected April 2028. Funded 100% through Walmart Live Better U.',
  },
  {
    title: '🎓 B.S. Computing — London Metropolitan University',
    text: 'Itahari International College, Nepal · Upper Second Class Honours · 2022–2024. Final-year project: Astrobot Rover.',
  },
  {
    title: '📜 Professional Certificates',
    text: 'IBM Full Stack Software Developer · Google Data Analytics · Google AI — all completed and verifiable.',
  },
  {
    title: '🏅 Achievements',
    text: 'IIC Quest Hackathon winner · Futurama 2023 IoT presenter · Robotics competition runner-up · Army Honor Graduate (BCT & AIT) · Vets to Drones member.',
  },
];

// my certificates, click to see
export const certificates = [
  { name: 'IBM Full Stack Software Developer', from: 'IBM / Coursera', type: 'tech', icon: '💻', file: '/certificates/ibm-full-stack.jpg' },
  { name: 'Google Data Analytics', from: 'Google / Coursera', type: 'tech', icon: '📊', file: '/certificates/google-data-analytics.jpg' },
  { name: 'Google AI Professional', from: 'Google / Coursera', type: 'tech', icon: '🤖', file: '/certificates/google-ai.jpg' },
  { name: 'Node.js', from: 'LinkedIn Learning', type: 'tech', icon: '🟢', file: '/certificates/nodejs.jpg' },
  { name: 'Git and GitHub', from: 'LinkedIn Learning', type: 'tech', icon: '🐙', file: '/certificates/git-github.jpg' },
  { name: 'Web Developer', from: 'LinkedIn Learning', type: 'tech', icon: '🌐', file: '/certificates/web-developer.jpg' },
  { name: 'Python Essential Training', from: 'LinkedIn Learning', type: 'tech', icon: '🐍', file: '/certificates/python.jpg' },
  { name: 'Linux Command Line', from: 'LinkedIn Learning', type: 'tech', icon: '🐧', file: '/certificates/linux.jpg' },
  { name: 'Honor Graduate - Basic Training', from: 'U.S. Army', type: 'army', icon: '🎖️' },
  { name: 'Honor Graduate - AIT (92F)', from: 'U.S. Army', type: 'army', icon: '🎖️' },
  { name: 'Petroleum Supply Specialist Diploma', from: 'U.S. Army', type: 'army', icon: '⛽', file: '/certificates/petroleum-supply-diploma.jpg' },
  { name: 'Quartermaster Affiliation', from: 'U.S. Army', type: 'army', icon: '🎖️', file: '/certificates/quartermaster.jpg' },
  { name: 'BSEP Completion', from: 'U.S. Army', type: 'army', icon: '📚', file: '/certificates/bsep.jpg' },
  { name: 'Vets to Drones - Orientation', from: 'Vets to Drones', type: 'army', icon: '🛸', file: '/certificates/v2d-orientation.jpg' },
  { name: 'Vets to Drones - Basic Flight', from: 'Vets to Drones', type: 'army', icon: '🛸', file: '/certificates/v2d-basic-flight.jpg' },
  { name: 'Vets to Drones - UAS Industry', from: 'Vets to Drones', type: 'army', icon: '🛸', file: '/certificates/v2d-uas-industry.jpg' },
  { name: 'Vets to Drones - Mission Ready', from: 'Vets to Drones', type: 'army', icon: '🛸', file: '/certificates/v2d-mission-ready.jpg' },
  { name: 'Customer Service Foundations', from: 'LinkedIn Learning', type: 'work', icon: '🎧', file: '/certificates/customer-service.jpg' },
  { name: 'HIPAA - Field', from: 'Walmart Training', type: 'work', icon: '🏥' },
  { name: 'AML & Anti-Fraud Foundations', from: 'Walmart Training', type: 'work', icon: '🛡️' },
  { name: 'Card Reader Security', from: 'Walmart Training', type: 'work', icon: '💳' },
  { name: 'Hazardous Materials Foundations', from: 'Walmart Training', type: 'work', icon: '⚠️' },
  { name: 'PPE - Personal Protective Equipment', from: 'Walmart Training', type: 'work', icon: '🦺' },
  { name: 'IIC INNOVEX 2023 Volunteer', from: 'Itahari International College', type: 'volunteer', icon: '🤝', file: '/certificates/volunteer-innovex.jpg' },
  { name: 'Greater Austin Nepali Society Seva', from: 'Greater Austin Nepali Society', type: 'volunteer', icon: '🙏', file: '/certificates/volunteer-austin-nepali.jpg' },
];
