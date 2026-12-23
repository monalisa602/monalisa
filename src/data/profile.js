export const profile = {
  name: 'Monalisa Patra',
  initials: 'MP',
  roleShort: 'Web Developer',
  headline:
    'Web Developer | React.js | React Native | JavaScript | IoT Application Development',
  location: 'Bhubaneswar, Odisha, India',
  locationShort: 'Bhubaneswar, Odisha',
  currentCompany: 'Bariflo Cybernetics Pvt. Ltd.',
  currentRole: 'Web Developer',
  currentSince: 'Dec 2025 – Present',
  availabilityLabel: 'Web Developer @ Bariflo Cybernetics',
  summary:
    'Web Developer with hands-on experience building responsive web and mobile applications using React.js and React Native. Experienced in REST API integration, real-time IoT communication using MQTT, responsive UI development, and frontend-backend integration. Currently working at Bariflo Cybernetics Pvt. Ltd., contributing to web and mobile application development with a focus on usability, performance, and reliable data-driven interfaces.',
  shortBio:
    'I craft responsive web and mobile interfaces in React.js and React Native — bridging clean UI engineering with REST APIs and real-time MQTT telemetry for IoT applications.',
  email: 'pmonalisa603@gmail.com',
  // Public LinkedIn profile URL (note: /public-profile/settings/ is the settings page; replace with your https://www.linkedin.com/in/... URL so visitors can open it)
  linkedinUrl: 'https://www.linkedin.com/public-profile/settings/',
  // Optional: add your GitHub profile URL (e.g., https://github.com/your-username)
  githubUrl: '',
  languages: ['English', 'Hindi', 'Odia'],
  interests: ['Travelling', 'Reading'],
};

export const stats = [
  { value: 'MCA', label: 'Postgraduate', sub: 'USBM, Bhubaneswar' },
  { value: '10+', label: 'Projects', sub: 'Web, Mobile & IoT' },
  { value: 'Web & Mobile', label: 'Dual Platform', sub: 'React.js & React Native' },
  { value: 'REST + MQTT', label: 'Real-Time Stack', sub: 'Live IoT Data Flows' },
];

export const focusPillars = [
  {
    id: 'ui',
    title: 'Responsive UI Engineering',
    description:
      'Reusable, accessible React.js and React Native components designed with Tailwind CSS to stay crisp across web browsers and mobile devices.',
  },
  {
    id: 'iot',
    title: 'Real-Time IoT & MQTT',
    description:
      'Live telemetry dashboards and equipment control screens powered by MQTT messaging and validated frontend-backend control flows.',
  },
  {
    id: 'api',
    title: 'API & State Integration',
    description:
      'Clean REST API integration covering data retrieval, submission, loading and error states, and reliable end-to-end debugging.',
  },
];

export const skillGroups = [
  {
    category: 'Frontend & Mobile',
    filter: 'frontend',
    description: 'Building responsive, reusable user interfaces for web and mobile platforms.',
    items: ['React.js', 'React Native', 'Tailwind CSS', 'Responsive Web Design'],
  },
  {
    category: 'Languages',
    filter: 'frontend',
    description: 'Core web scripting, semantic structure, and modern layout styling.',
    items: ['JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    category: 'API & Communication',
    filter: 'iot',
    description: 'Connecting interfaces to live backend services and IoT devices.',
    items: ['REST APIs', 'MQTT'],
  },
  {
    category: 'Core Engineering Areas',
    filter: 'iot',
    description: 'End-to-end reliability across data-driven application screens.',
    items: [
      'API Integration',
      'Frontend-Backend Integration',
      'Real-Time Data',
      'Responsive UI',
    ],
  },
  {
    category: 'Tools & Workflow',
    filter: 'tools',
    description: 'Everyday tools for version control, API testing, and debugging.',
    items: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
];

export const projects = [
  {
    id: 'iocl-treatment-process',
    number: '01',
    title: 'IOCL Treatment Process Application',
    subtitle: 'Mobile Equipment Control & Operational Dashboards',
    organization: 'Bariflo Cybernetics Pvt. Ltd.',
    category: 'mobile',
    tags: ['Mobile', 'IoT & Real-Time'],
    platform: 'React Native Mobile App',
    mockupType: 'iocl',
    summary:
      'Responsive React Native application enabling operators to monitor treatment-process equipment, review operation logs, and trigger manual controls backed by REST APIs and real-time MQTT messaging.',
    highlights: [
      'Developed responsive React Native interfaces for treatment-process equipment and operational dashboards.',
      'Integrated backend APIs for manual equipment control, status retrieval, and operation logs across modules such as Flocculation and Coagulant Dosing.',
      'Worked with MQTT-based real-time equipment communication and validated frontend-backend control flows.',
    ],
    modules: ['Flocculation', 'Coagulant Dosing', 'Manual Control', 'Operation Logs'],
    tech: ['React Native', 'REST APIs', 'MQTT', 'JavaScript'],
    role: 'Web Developer (Mobile & IoT Integration)',
    outcome:
      'Unified real-time monitoring and validated manual equipment command flows into a single mobile-first operational interface.',
  },
  {
    id: 'aquafarming-application',
    number: '02',
    title: 'AquaFarming Application',
    subtitle: 'Real-Time IoT Monitoring & Dashboard Platform',
    organization: 'Bariflo Cybernetics Pvt. Ltd.',
    category: 'web',
    tags: ['Web', 'IoT & Real-Time'],
    platform: 'React.js Web Application',
    mockupType: 'aqua',
    summary:
      'Responsive React.js and Tailwind CSS dashboard for aqua-farming operations, combining REST API data management with MQTT-driven real-time IoT data exchange and live dashboard updates.',
    highlights: [
      'Developed responsive application interfaces using React.js and JavaScript.',
      'Integrated REST APIs for application data communication.',
      'Implemented MQTT for real-time IoT data exchange and dashboard updates.',
      'Designed responsive interfaces using Tailwind CSS.',
    ],
    modules: ['Live IoT Feed', 'Dashboard Updates', 'API Data Sync', 'Responsive Views'],
    tech: ['React.js', 'JavaScript', 'REST APIs', 'MQTT', 'Tailwind CSS'],
    role: 'Web Developer',
    outcome:
      'Delivered responsive, data-driven monitoring screens engineered to keep live sensor updates readable across desktop and mobile viewports.',
  },
];

export const experience = [
  {
    id: 'bariflo',
    company: 'Bariflo Cybernetics Pvt. Ltd.',
    role: 'Web Developer',
    period: 'Dec 2025 – Present',
    type: 'Full-Time',
    location: 'Bhubaneswar, Odisha',
    bullets: [
      'Develop responsive and reusable UI components using React.js with a focus on usability and performance.',
      'Build and maintain web applications and company websites using modern frontend technologies.',
      'Develop responsive mobile application interfaces using React Native.',
      'Integrate REST APIs for retrieving, submitting, and managing application data.',
      'Implement MQTT-based real-time communication for IoT dashboards and live equipment data.',
      'Work on frontend-backend integration, API response handling, application states, and error handling.',
      'Test and debug application functionality across development environments and mobile emulators.',
    ],
    stack: ['React.js', 'React Native', 'JavaScript', 'Tailwind CSS', 'REST APIs', 'MQTT'],
  },
  {
    id: 'web-bucket',
    company: 'Web Bucket',
    role: 'Web Development Internship',
    period: 'Internship',
    type: 'Internship',
    location: 'Web Development',
    bullets: [
      'Built a web application using React.js, Node.js, Express.js, MongoDB, and Tailwind CSS.',
      'Designed responsive user interfaces using Tailwind CSS with clean layout structure.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
  },
];

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    short: 'MCA',
    institution: 'United School of Business Management (USBM), Bhubaneswar',
    period: '2023 – 2025',
    highlight: true,
  },
  {
    degree: 'Graduation',
    short: 'Bachelor’s',
    institution: 'F.M. University',
    period: '2020 – 2023',
    highlight: false,
  },
  {
    degree: 'CHSE (+2)',
    short: '+2',
    institution: 'SriRam R.H.S.S',
    period: '2018 – 2020',
    highlight: false,
  },
  {
    degree: 'Matriculation (10th)',
    short: '10th',
    institution: 'BSE Odisha',
    period: '2018',
    highlight: false,
  },
];
