// Single source of truth for portfolio content.
// Facts come from the Fullstack résumé (public/Arshpreet_Singh_Esher_resume.pdf).
// Text wrapped in **double asterisks** is rendered as an emphasised metric.

export const profile = {
  name: 'Arshpreet Singh',
  fullName: 'Arshpreet Singh Esher',
  role: 'Full-stack engineer',
  tagline: 'Full Stack Developer | Node.js | React.js | MERN',
  company: 'JungleWorks',
  location: 'Mohali, Punjab, India',
  shortLocation: 'Mohali, IN',
  timeZone: 'Asia/Kolkata',
  email: 'arshpreet.singh.dev@gmail.com',
  phone: '+91 6280938771',
  phoneHref: 'tel:+916280938771',
  github: 'https://github.com/Arsh-Coding',
  githubLabel: 'github.com/Arsh-Coding',
  linkedin: 'https://www.linkedin.com/in/arshpreet-singh-mern/',
  linkedinLabel: 'linkedin.com/in/arshpreet-singh-mern',
  resumePdf: '/Arshpreet_Singh_Esher_resume.pdf',
  resumeDownloadName: 'Arshpreet_Singh_Resume.pdf',
};

export const availability = {
  headline: 'Open to full-stack & backend roles',
  facts: [
    { label: 'Role', value: 'Backend or full-stack engineer' },
    { label: 'Location', value: 'Mohali · Remote · Open to relocation' },
    { label: 'Stack', value: 'Node.js, MERN, microservices' },
    { label: 'Notice', value: 'Available to discuss immediately' },
  ],
};

export const metrics = [
  {
    value: 5000,
    suffix: '+',
    format: 'comma',
    label: 'rides a month served by services I build',
    context: 'Ride-hailing microservices',
  },
  {
    value: 10,
    suffix: 'K+',
    label: 'payments a month, zero duplicate charges',
    context: 'Stripe · Square',
  },
  {
    value: 30,
    prefix: '−',
    suffix: '%',
    label: 'average API response latency',
    context: 'Rides · fares · payouts',
  },
  {
    value: 99,
    suffix: '%+',
    label: 'delivery on SMS, push and email flows',
    context: 'Event-driven pipelines',
  },
];

export const projects = [
  {
    slug: 'ride-hailing',
    index: '01',
    title: 'Ride-hailing white-label platform',
    kind: 'Production',
    summary:
      'Scheduled ride booking for a white-label ride-hailing brand: real-time driver matching, exact pickup times and automated backend scheduling.',
    outcomes: [
      { value: '90%', label: 'fewer manual booking errors' },
      { value: '1,000+', label: 'bookings during beta' },
    ],
    built: [
      'Scheduled-booking engine with real-time driver matching and precise pickup-time selection',
      'Automated backend scheduling logic that replaced error-prone manual booking',
      'Google Maps APIs for address autocomplete, route calculation and pickup/drop-off geolocation',
    ],
    stack: ['Node.js', 'Express', 'Microservices', 'Google Maps API'],
    live: 'https://userweb.blackbadgetransportation.com/en/home',
    liveLabel: 'userweb.blackbadgetransportation.com',
    code: null,
    image: {
      src: '/assets/userweb-project.png',
      width: 1897,
      height: 914,
      alt: 'BlackBadge ride booking homepage with a Book a Ride form for pickup, destination and schedule',
    },
  },
  {
    slug: 'women-in-workforce',
    index: '02',
    title: 'Women in Workforce',
    kind: 'Job portal · MERN',
    summary:
      'A job portal connecting women with employers across the UK, Europe and India, with separate employer and candidate portals.',
    outcomes: [
      { value: '200+', label: 'users onboarded at launch' },
      { value: 'JWT + RBAC', label: 'employer & candidate roles' },
    ],
    built: [
      'JWT authentication with role-based access control for employers and candidates',
      'Redux state management across job search and application flows',
      'Real-time job-alert notifications',
    ],
    stack: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB'],
    live: 'https://women-at-work.vercel.app/',
    liveLabel: 'women-at-work.vercel.app',
    code: 'https://github.com/Arsh-Coding/WomenAtWork',
    image: {
      src: '/assets/projectW.jpg',
      width: 1891,
      height: 772,
      alt: 'Women in Workforce homepage with a job search by keyword, location and area of expertise',
    },
  },
  {
    slug: 'realtime-chat',
    index: '03',
    title: 'Real-time chat app',
    kind: 'Socket.io · MERN',
    summary:
      'Bidirectional chat over Socket.io WebSockets with persistent history, bcrypt-hashed passwords and protected routes.',
    outcomes: [
      { value: '100+', label: 'concurrent users supported' },
      { value: 'MongoDB', label: 'persistent chat history' },
    ],
    built: [
      'Real-time bidirectional messaging with Socket.io WebSockets',
      'Chat history persisted in MongoDB',
      'bcrypt password hashing and protected routes',
    ],
    stack: ['Socket.io', 'Node.js', 'Express', 'MongoDB', 'React'],
    live: 'https://chat-app-whiz-chat-1.onrender.com/',
    liveLabel: 'chat-app-whiz-chat-1.onrender.com',
    code: 'https://github.com/Arsh-Coding/Chat-App-Whiz-Chat',
    image: {
      src: '/assets/chatproject.jpg',
      width: 1606,
      height: 789,
      alt: 'Chat app with a contact list on the left and an active conversation on the right',
    },
  },
];

export const experience = [
  {
    company: 'JungleWorks',
    role: 'Associate Software Engineer',
    period: 'Jul 2025 — Present',
    location: 'Mohali, Punjab',
    current: true,
    badge: 'Trainee → full-time in 6 months',
    summary:
      'Backend for white-label ride-hailing products: rides, fares, payouts, payments and notifications.',
    highlights: [
      'Built and optimized Node.js services and REST APIs across ride-hailing microservices (ride lifecycle, dynamic fares, automated payouts), serving **5,000+ rides a month** and cutting average API latency by **~30%**.',
      'Integrated **Stripe and Square** through idempotent REST APIs: **10,000+ transactions a month with zero duplicate charges**.',
      'Engineered event-driven pipelines for push notifications, job scheduling and subscriptions, improving system reliability by **25%**.',
      'Shipped SMS gateway, wallet-recharge and email/push flows at **99%+ delivery**; fixed **30+ critical bugs** and cut the open backlog by **40%**.',
    ],
    extra: [
      'Worked with product and QA in Agile/Scrum to deliver features on schedule.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'MySQL', 'Stripe', 'Square', 'AngularJS'],
  },
  {
    company: 'SDNA Tech',
    role: 'MERN Stack Developer Intern',
    period: 'Jan 2025 — Jul 2025',
    location: 'Mohali, Punjab',
    current: false,
    summary: 'Full-stack features for client-facing web products.',
    highlights: [
      'Built full-stack MERN features across **3 client-facing products**, on both the React UI and the Express API.',
      'Designed **10+ REST endpoints** with validation, error handling and role-based access, with **100% endpoint test coverage** in Postman.',
      'Took part in **5+ code reviews a week**, helping cut PR merge conflicts by **20%**.',
    ],
    extra: [
      'Worked in Agile sprints: planning, daily standups and iterative delivery.',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
];

export const education = [
  {
    school: 'Rayat Bahra University',
    degree: 'B.Tech, Computer Science & Engineering',
    period: '2021 — 2025',
    location: 'Mohali',
  },
  {
    school: 'DAV Sr. Sec. School',
    degree: '12th, Non-Medical',
    period: '2019 — 2021',
    location: 'Mohali',
  },
  {
    school: "St. Xavier's High School",
    degree: '10th, Science (ICSE Board)',
    period: '2018',
    location: null,
  },
];

export const skills = [
  {
    group: 'Backend',
    items: ['Node.js', 'Express.js', 'REST API design', 'Microservices', 'WebSockets', 'Socket.io'],
  },
  {
    group: 'Frontend',
    items: ['React.js', 'Next.js', 'Redux', 'AngularJS', 'Tailwind CSS'],
  },
  {
    group: 'Data',
    items: ['MongoDB', 'Mongoose', 'MySQL'],
  },
  {
    group: 'Payments & integrations',
    items: ['Stripe', 'Square', 'Google Maps API', 'SMS gateway', 'Push notifications', 'JWT / RBAC'],
  },
  {
    group: 'Cloud & deploy',
    items: ['AWS EC2', 'PM2', 'Docker', 'Nginx (basic)', 'CI/CD (Git-based)'],
  },
  {
    group: 'Languages',
    items: ['JavaScript', 'TypeScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    group: 'Tools',
    items: ['Git & GitHub', 'Postman', 'npm', 'Agile / Scrum', 'GitHub Copilot', 'Cursor'],
  },
];

export const principles = [
  {
    title: 'Idempotent by default',
    body: 'Networks fail and clients retry. The payment endpoints I build can safely run twice without charging twice. That is how 10,000+ monthly transactions ran with zero duplicate charges.',
  },
  {
    title: 'Async where it matters',
    body: 'Notifications, scheduling and subscriptions run on event-driven pipelines, so a slow SMS gateway never blocks a ride. Reliability went up 25% and delivery sits at 99%+.',
  },
  {
    title: 'Measure before optimizing',
    body: 'Latency work starts with numbers, not hunches. That is how ride, fare and payout APIs got about 30% faster on average.',
  },
];

// Verbatim résumé content, used by the /resume page so it matches the PDF.
export const resume = {
  summary:
    'Full-stack Software Engineer with 1.5+ years of experience building Node.js, Express.js, and REST API backends within a microservices architecture, backed by MongoDB and MySQL, alongside React.js/Next.js frontends. Production experience with payment integrations (Stripe, Square), JWT-based authentication, real-time systems (Socket.io), Docker containerization, and AWS EC2/PM2 for deployment. Seeking full-stack engineering roles in product-driven, high-scale environments.',
  skills: [
    { label: 'Languages', value: 'JavaScript, TypeScript, HTML5, CSS3, SQL' },
    { label: 'Frontend', value: 'React.js, Next.js, Redux, AngularJS, Tailwind CSS' },
    {
      label: 'Backend',
      value: 'Node.js, Express.js, REST API Design, Microservices-based Architecture, WebSockets, Socket.io',
    },
    { label: 'Databases', value: 'MongoDB, Mongoose, MySQL' },
    {
      label: 'Cloud & Deployment',
      value: 'AWS EC2, PM2, Docker, Nginx (basic), CI/CD (Git-based workflows)',
    },
    {
      label: 'Payments & Integrations',
      value: 'Stripe, Square, Google Maps API, SMS Gateway, Push Notifications, JWT/RBAC',
    },
    {
      label: 'Version Control & Tools',
      value: 'Git, GitHub, Postman, npm, Agile/Scrum, GitHub Copilot, Cursor',
    },
  ],
  experience: [
    {
      role: 'Associate Software Engineer',
      company: 'JungleWorks',
      period: 'July 2025 – Present',
      bullets: [
        'Built and optimized Node.js backend services and REST APIs across ride-hailing microservices — ride lifecycle management, dynamic fare computation, and automated payout systems — serving 5,000+ rides/month and reducing average API response latency by ~30%.',
        'Built and integrated payment gateway solutions using Stripe and Square with idempotent REST APIs and robust error handling, supporting 10,000+ monthly transactions with zero duplicate-charge incidents.',
        'Engineered asynchronous processing pipelines for push notifications, job scheduling, and subscription management using event-driven architecture, improving overall system reliability by 25%.',
        'Integrated third-party services including SMS gateway, wallet recharge APIs, and automated email/push notification flows using async event handling, achieving 99%+ delivery rate; fixed 30+ critical bugs across scheduling, subscription, and vehicle-assignment modules, cutting the open issue backlog by 40%.',
        'Collaborated cross-functionally with product and QA teams following Agile/Scrum methodology to deliver features on schedule.',
      ],
    },
    {
      role: 'MERN Stack Developer Intern',
      company: 'SDNA Tech',
      period: 'January 2025 – July 2025',
      bullets: [
        'Built full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js) across 3 client-facing products, contributing to both frontend UI and backend API layers.',
        'Designed and implemented 10+ RESTful API endpoints with input validation, error handling, and role-based access control, achieving 100% endpoint test coverage via Postman.',
        'Participated in 5+ weekly code reviews, enforcing coding standards and reducing PR merge conflicts by 20%.',
        'Followed Agile development practices including sprint planning, daily standups, and iterative delivery.',
      ],
    },
  ],
  projects: [
    {
      name: 'Ride Hailing White Labeling Service',
      link: 'https://userweb.blackbadgetransportation.com/en/home',
      bullets: [
        'Architected a scheduled ride booking system with real-time driver matching, precise pickup-time selection, and automated backend scheduling logic, reducing manual booking errors by 90%.',
        'Integrated Google Maps APIs for live address autocomplete, route calculation, and pickup/drop-off geolocation mapping, serving 1,000+ bookings in beta.',
      ],
    },
    {
      name: 'Women At Workforce — Job Portal',
      link: 'https://women-at-work.vercel.app/',
      bullets: [
        'Developed a full-stack MERN job portal connecting women with employment opportunities; onboarded 200+ users at launch with employer and candidate portals.',
        'Implemented JWT-based authentication, role-based access control (RBAC), Redux state management, and real-time job-alert notifications.',
      ],
    },
    {
      name: 'Real-Time Chat Application',
      link: 'https://chat-app-whiz-chat-1.onrender.com/',
      bullets: [
        'Built a real-time bidirectional chat application using Socket.io WebSockets supporting 100+ concurrent users with persistent chat history in MongoDB, secured with bcrypt password hashing and protected routes.',
      ],
    },
  ],
  education: [
    {
      school: 'Rayat Bahra University, Mohali',
      degree: 'B.Tech in Computer Science and Engineering',
      period: '2021 – 2025',
    },
    { school: 'DAV Sr. Sec. School', degree: '12th — Non-Medical', period: '2019 – 2021' },
    { school: "St. Xavier's High School", degree: '10th — Science (ICSE Board)', period: '2018' },
  ],
};
