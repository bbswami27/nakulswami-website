export const projectsData = [
  // --- COMPLETED PROJECTS ---
  {
    id: 'easy-business-erp-crm',
    title: 'Easy Business - Integrated ERP & CRM Suite',
    category: 'completed',
    type: 'Enterprise Software',
    client: 'Corporate Enterprise Client',
    description: 'An all-in-one business management ERP & CRM software suite for managing multi-branch inventory, sales pipelines, billing, customer relationships, and automated financial reports.',
    techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://example.com/easy-business',
    githubUrl: null,
    metrics: ['+180% Operational Efficiency', 'Multi-Branch Inventory Sync', 'Role-Based Access Control'],
    highlights: [
      'Centralized CRM leads & sales pipeline dashboard with automated follow-ups.',
      'GST-compliant invoicing and GST return data export engine.',
      'Real-time inventory stock level tracking across warehouse locations.'
    ],
    completionDate: 'July 2026'
  },
  {
    id: 'invoice-verification-system',
    title: 'Automated Invoice Verification System',
    category: 'completed',
    type: 'FinTech Software Solution',
    client: 'Finance & Audit Client',
    description: 'Smart invoice verification software that uses OCR optical scanning to validate vendor bill numbers, cross-check GST tax entries, and flag duplicate or fraudulent claims.',
    techStack: ['Python', 'FastAPI', 'React', 'Tesseract OCR', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://example.com/invoice-verifier',
    githubUrl: null,
    metrics: ['99.4% OCR Scanning Accuracy', 'Sub-second Verification Time'],
    highlights: [
      'Automated PDF & image receipt scanning with data extraction.',
      'Instant GSTIN vendor verification against tax portal APIs.',
      'Discrepancy audit log reporting with Excel export.'
    ],
    completionDate: 'June 2026'
  },
  {
    id: 'home-expenses-tracker',
    title: 'Home Expenses Tracker',
    category: 'completed',
    type: 'Android App',
    client: 'Play Store Release',
    description: 'A user-friendly Android application designed for tracking daily household expenses, managing family budgets, and generating monthly visual financial reports.',
    techStack: ['Android Native', 'Kotlin', 'SQLite', 'Firebase', 'Material Design'],
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://play.google.com/store',
    githubUrl: null,
    metrics: ['5,000+ Active Installs', '4.8/5 Play Store Rating', '100% Offline Support'],
    highlights: [
      'Category-wise daily expense logging and monthly budget alerts.',
      'Interactive pie charts and expense summary export to PDF/Excel.',
      'Secure local data encryption with Cloud backup option.'
    ],
    completionDate: 'May 2026'
  },
  {
    id: 'ghar-budget',
    title: 'Ghar Budget App',
    category: 'completed',
    type: 'Android App',
    client: 'Play Store Release',
    description: 'A specialized Indian household budget management Android app built to simplify monthly bill tracking, savings goals, and recurring expense reminders.',
    techStack: ['Android', 'Java/Kotlin', 'Room DB', 'MPAndroidChart'],
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://play.google.com/store',
    githubUrl: null,
    metrics: ['2,500+ Downloads', '4.9/5 User Rating'],
    highlights: [
      'Automated SMS bill reminder detection and alert notifications.',
      'Multi-user family expense sync across multiple smartphones.',
      'Simple, intuitive Hindi & English user interface.'
    ],
    completionDate: 'April 2026'
  },
  {
    id: 'vishnu-textile',
    title: 'Vishnu Textile E-Commerce Portal',
    category: 'completed',
    type: 'E-Commerce / Business Website',
    client: 'Vishnu Textiles',
    description: 'Official web platform for Vishnu Textiles featuring interactive fabric catalogs, wholesale bulk price calculator, and direct WhatsApp order inquiries.',
    techStack: ['React', 'Node.js', 'Tailwind CSS', 'MongoDB', 'WhatsApp API'],
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://vishnutextile.com',
    githubUrl: null,
    metrics: ['+120% Wholesale Lead Inquiries', '1.2s Fast Page Load Speed'],
    highlights: [
      'High-resolution fabric texture gallery with instant search filters.',
      'Automated WhatsApp inquiry payload generation for instant business deals.',
      'Mobile-optimized responsive design tailored for textile buyers.'
    ],
    completionDate: 'March 2026'
  },
  {
    id: 'nakul-swami-official',
    title: 'nakulswami.com Portfolio Platform',
    category: 'completed',
    type: 'Web Application & Agency Portal',
    client: 'Nakul Swami (Official)',
    description: 'Official portfolio and web services platform for nakulswami.com, showcasing web development, Android apps, software suites, interactive quote calculators, and case studies.',
    techStack: ['React 18', 'Vite', 'Tailwind CSS', 'Lucide React', 'Glassmorphism UI'],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://nakulswami.com',
    githubUrl: 'https://github.com/nakulswami',
    metrics: ['100/100 Core Web Vitals', 'Responsive Dark & Light Mode'],
    highlights: [
      'Categorized projects hub for Completed, Ongoing, and Upcoming projects.',
      'Interactive cost estimator widget with instant price calculation.',
      'Fast 2-hour response SLA direct contact form.'
    ],
    completionDate: 'August 2026'
  },

  // --- ONGOING PROJECTS ---
  {
    id: 'pixel-reels',
    title: 'Pixel Reels',
    category: 'ongoing',
    type: 'Short-Form Video & Reels App',
    client: 'Active App Build',
    description: 'A modern video creation and short-form reels platform featuring instant video rendering, custom filters, audio overlay tracks, and social sharing feeds.',
    techStack: ['React Native', 'Android', 'FFmpeg', 'Node.js', 'AWS S3'],
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
    progress: 75,
    statusStage: 'Video Processing Engine & Social Feed Integration',
    estimatedCompletion: 'November 2026',
    milestones: [
      { name: 'UI/UX Design & Camera Capture Interface', completed: true },
      { name: 'FFmpeg Video Trimming & Filter Engine', completed: true },
      { name: 'Cloud Video Upload & AWS S3 CDN Storage', completed: true },
      { name: 'Audio Overlay & Music Selection Library', completed: false },
      { name: 'Final Play Store Release & Load Testing', completed: false }
    ],
    highlights: [
      'Real-time camera filter effects and speed control controls.',
      'Background video compression for low bandwidth uploading.',
      'Trending sound library integration.'
    ]
  },
  {
    id: 'desi-taal',
    title: 'Desi Taal - Indian Music & Beats App',
    category: 'ongoing',
    type: 'Audio Streaming & Rhythm App',
    client: 'Active Music App Build',
    description: 'An Indian rhythm and music streaming application featuring curated traditional beats, loop players, instrument practice tracks, and background audio playback.',
    techStack: ['Android Native', 'Kotlin', 'ExoPlayer', 'Firebase', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    progress: 65,
    statusStage: 'ExoPlayer Audio Engine & Loops Library Sync',
    estimatedCompletion: 'December 2026',
    milestones: [
      { name: 'Rhythm Selection Grid & UI Design', completed: true },
      { name: 'High-Quality Audio Loop Engine (ExoPlayer)', completed: true },
      { name: 'Tempo & BPM Speed Controller Widget', completed: false },
      { name: 'Offline Audio Caching & Downloads', completed: false },
      { name: 'Play Store Launch & Analytics', completed: false }
    ],
    highlights: [
      'Seamless looping playback engine for tabla & taal practice.',
      'BPM speed controller allowing users to slow down or speed up beats.',
      'Clean background playback notification controls.'
    ]
  },
  {
    id: 'gitpit-chat',
    title: 'GitPit Chat App',
    category: 'ongoing',
    type: 'Android & Web Chat App',
    client: 'Active Product Build',
    description: 'A fast, real-time messaging application for developer teams and communities featuring end-to-end encrypted messaging, media sharing, and channel rooms.',
    techStack: ['Android', 'React Native', 'WebSockets', 'Node.js', 'Firebase'],
    image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=800&q=80',
    progress: 85,
    statusStage: 'WebSocket Real-Time Media Sync & Beta Testing',
    estimatedCompletion: 'October 2026',
    milestones: [
      { name: 'UI/UX Design & Navigation Architecture', completed: true },
      { name: 'Firebase Authentication & User Profiles', completed: true },
      { name: 'Real-time WebSocket Chat Engine', completed: true },
      { name: 'Push Notifications & Background Sync', completed: true },
      { name: 'Final Play Store Release & Load Testing', completed: false }
    ],
    highlights: [
      'Instant real-time message delivery with typing indicators.',
      'Code snippet sharing with built-in syntax highlighting.',
      'Group chat channels and direct one-on-one messaging.'
    ]
  },

  // --- UPCOMING / COMING SOON PROJECTS ---
  {
    id: 'ai-content-studio',
    title: 'NexusAI Automated Studio',
    category: 'upcoming',
    type: 'AI Web Application',
    client: 'Product Concept',
    description: 'An AI-driven copywriting and graphic creation studio designed for e-commerce store owners and digital marketers.',
    techStack: ['React', 'Tailwind CSS', 'OpenAI API', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
    expectedStart: 'December 2026',
    statusStage: 'Planning & Architecture Design',
    interestCount: 142,
    highlights: [
      'One-click product description and ad copy generator.',
      'Direct sync to Shopify and WordPress blogs.'
    ]
  }
];
