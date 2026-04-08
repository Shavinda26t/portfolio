export const projects = [
  {
    id: 'health-wellness',
    title: 'Health and Wellness Management System',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    shortDesc: 'An end-to-end healthcare platform connecting patients with providers.',
    description: 'A full-stack MERN application designed to streamline medical appointments and patient records. It features a robust role-based access control system for admins, doctors, and patients.',
    features: [
      'Real-time appointment scheduling and availability tracking',
      'Automated email/SMS reminders for upcoming consultations',
      'Secure patient medical history and prescription management',
      'Doctor dashboards for managing daily schedules and patient queues',
      'Admin panel for user management and system analytics'
    ],
    challenges: 'Handling real-time synchronization between doctor availability and patient bookings was a key technical hurdle. I solved this by implementing an optimistic UI update strategy combined with backend validation.',
    outcomes: 'Reduced appointment booking time by 40% and improved patient data accessibility for medical staff.',
    figmaLink: '#',
    githubLink: 'https://github.com/Shavinda26t'
  },
  {
    id: 'hotel-mgmt',
    title: 'Hotel Management System',
    stack: ['Java', 'MySQL', 'Swing/MVC'],
    shortDesc: 'Streamlining hospitality operations with a robust MVC architecture.',
    description: 'A desktop application built using Java and MySQL, following the Model-View-Controller design pattern. It handles the complete lifecycle of hotel guest management, from booking to feedback.',
    features: [
      'Dual login system for Guests and Administrators',
      'Real-time room availability and booking engine',
      'Automated billing and invoice generation',
      'Integrated feedback system for service improvement',
      'Dynamic reporting for occupancy rates and revenue'
    ],
    challenges: 'Ensuring database consistency during simultaneous booking requests in a multi-user environment. I implemented transaction-level locking to prevent double-booking.',
    outcomes: 'Successfully virtualized front-desk operations, leading to a more organized guest experience.',
    githubLink: 'https://github.com/Shavinda26t'
  },
  {
    id: 'abc-news',
    title: 'ABC News Mobile App',
    stack: ['Figma', 'Android Studio', 'Java'],
    shortDesc: 'A modern news browsing experience with intuitive UI/UX design.',
    description: 'A native Android application that provides a seamless news consumption experience. The project emphasizes the transition from high-fidelity Figma prototypes to a functional Android implementation.',
    features: [
      'Instant news browsing with category-based filtering',
      'Interactive article reading views with rich media support',
      'Push notifications for breaking news alerts',
      'Personalized "Saved Articles" feature for offline reading',
      'Smooth transitions and micro-animations for enhanced UX'
    ],
    challenges: 'Implementing a fluid UI that mirrored the Figma design exactly while handling various screen sizes and orientations on Android.',
    outcomes: 'Created a highly rated user interface that prioritized readability and ease of navigation.',
    figmaLink: '#',
    githubLink: 'https://github.com/Shavinda26t'
  },
  {
    id: 'tournament-mgmt',
    title: 'Tournament Management System',
    stack: ['Spring Boot', 'REST APIs', 'MySQL'],
    shortDesc: 'Automating competitive sports logistics with complex scheduling logic.',
    description: 'A backend-driven system developed to handle complex sports tournament structures. It automates the generation of match schedules for both Round Robin and Knockout formats.',
    features: [
      'Automated match generation based on tournament type',
      'Comprehensive CRUD operations for player and team management',
      'Real-time score updates and automatic standings calculation',
      'Secure RESTful API endpoints for frontend consumption',
      'Multi-stage tournament support (Group stages to playoffs)'
    ],
    challenges: 'Designing the algorithm for scheduling matches without conflicts while ensuring fair rest periods between games for all teams.',
    outcomes: 'Automated a process that previously took hours of manual work, ensuring 100% accuracy in scheduling.',
    githubLink: 'https://github.com/Shavinda26t'
  },
  {
    id: 'omega-finance',
    title: 'OMEGA Finance Tracker App',
    stack: ['Kotlin', 'Android Studio', 'Firebase'],
    shortDesc: 'Empowering users with real-time financial literacy and monitoring.',
    description: 'A native Android application built with Kotlin, focusing on efficient local state management and real-time data persistence. It helps users gain control over their personal finances.',
    features: [
      'Dynamic expense and income tracking with real-time balance updates',
      'Categorized spending charts and financial health visualizations',
      'Budget goal setting and over-expenditure alerts',
      'Secure authentication and cloud backup for data',
      'User-friendly interface with custom UI components'
    ],
    challenges: 'Designing a reactive UI that updates instantly as transactions are added without sacrificing app performance.',
    outcomes: 'Helped beta testers identify spending patterns and reduce unnecessary expenses by an average of 15%.',
    githubLink: 'https://github.com/Shavinda26t'
  },
  {
    id: 'ai-search',
    title: 'Conversational AI Search System',
    stack: ['Node.js', 'SQL', 'NLP', 'Figma'],
    shortDesc: 'Bridging the gap between natural language and structured data.',
    description: 'An innovative search system that allows users to query business databases using conversational English. It leverages natural language processing to translate user intent into precise SQL queries.',
    features: [
      'Natural language intent handling for complex queries',
      'Stateless chat interface with context retention for follow-ups',
      'Real-time business data retrieval and visualization',
      'Intuitive admin dashboard for monitoring search performance',
      'Adaptive UI that adjusts based on search results'
    ],
    challenges: 'Handling linguistic ambiguity and mapping multiple ways of asking for the same data to a single SQL schema.',
    outcomes: 'Enabled non-technical stakeholders to access data insights directly without writing SQL or waiting for reports.',
    figmaLink: '#',
    githubLink: 'https://github.com/Shavinda26t'
  }
];

export const skills = [
  {
    category: 'Languages',
    items: ['Java', 'JavaScript', 'SQL', 'Python', 'C++', 'Kotlin', 'PHP']
  },
  {
    category: 'Frontend',
    items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite']
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Spring Boot']
  },
  {
    category: 'Database',
    items: ['MongoDB', 'MySQL']
  },
  {
    category: 'Tools & Design',
    items: ['Git', 'GitHub', 'Postman', 'Android Studio', 'Figma']
  }
];
