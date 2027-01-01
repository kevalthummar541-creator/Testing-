/* ==========================================================================
   Keval Thummar — Shared Project Case Study Data
   Strictly grounded in the brief and supplied project source files.
   ========================================================================== */

window.PORTFOLIO_PROJECTS = {
  advista: {
    id: 'advista',
    index: '03',
    category: 'Web Development',
    shortTitle: 'Advista',
    title: 'Advista — Outdoor Billboard Booking & Management System',
    subtitle: 'Full-stack outdoor advertising platform for Rajkot City, Gujarat.',
    tools: ['PHP 8.x', 'MySQL / MariaDB', 'HTML5', 'CSS3', 'JavaScript (AJAX)'],
    roleNote: 'Academic / Full-Stack Web Development Project',
    geography: 'Rajkot City, Gujarat, India',
    overview:
      'Advista is a full-stack outdoor advertising platform designed for discovering, booking, and managing billboards across prime traffic corridors in Rajkot City, Gujarat. It separates the public advertiser experience from a protected administrative dashboard.',
    goal:
      'Streamline outdoor hoarding discovery, real-time availability checking, campaign scheduling, artwork upload, and admin approval inside a single database-backed web application.',
    highlights: [
      'Real-time AJAX date-overlap conflict prevention',
      '9-table MySQL database (advista_db) with BCRYPT hashing',
      'Separate Client booking portal & protected Admin dashboard',
    ],
    features: [
      'Dynamic inventory browsing with filters by Rajkot location, format size (Small, Medium, Large), and availability status.',
      'Real-time date-overlap conflict checking via AJAX so overlapping bookings cannot double-reserve the same billboard.',
      'Automatic booking status synchronization (Approved → Live → Completed) and matching billboard availability updates.',
      'Campaign booking flow with inclusive day/price calculation and creative artwork upload (JPG, JPEG, PNG, PDF up to 10MB).',
      'Simulated checkout & payment confirmation screen generating transaction references recorded in MySQL.',
      'Client dashboard for bookings, notifications, profile/password management, and post-campaign ratings.',
      'Role-protected Admin panel for managing billboards, locations, booking approvals, client access, contact inquiries, and revenue reports.',
    ],
    workflowSteps: [
      { step: '01', title: 'Discover & Filter', text: 'Browse prime Rajkot corridors by location, billboard size, and live status.' },
      { step: '02', title: 'Check Availability', text: 'Select campaign dates with instant AJAX collision checking before booking.' },
      { step: '03', title: 'Upload & Checkout', text: 'Attach campaign creative artwork and complete simulated payment confirmation.' },
      { step: '04', title: 'Review & Go Live', text: 'Admin approves artwork, tracks campaign status, and updates availability automatically.' },
    ],
    database:
      'Backed by a 9-table MySQL schema (advista_db): admins, clients, locations, billboards, bookings, payments, reviews, notifications, and contact_messages. Passwords are stored using BCRYPT hashing.',
    setupNote:
      'Local runtime note: Advista runs on a PHP/MySQL stack such as XAMPP (Apache + MySQL/MariaDB). Source files and credentials are intentionally excluded from this public portfolio.',
    gallery: [
      {
        src: './assets/img/advista-ui-hero.jpg',
        alt: 'Rendered screenshot of the Advista homepage showing navigation, hero headline, floating search availability bar, and metrics row',
        caption: 'Homepage UI — Navigation, Hero Banner & Live Availability Search Bar',
      },
      {
        src: './assets/img/advista-ui-listings.jpg',
        alt: 'Rendered screenshot of the Advista Featured Billboard Locations grid for Rajkot',
        caption: 'Featured Inventory — Real Rajkot billboard locations with size badges & daily rates',
      },
      {
        src: './assets/img/advista-ui-workflow.jpg',
        alt: 'Rendered screenshot of the How Advista Works four-step booking section',
        caption: 'Booking Flow UI — Four-step campaign process from selection to launch',
      },
      {
        src: './assets/img/advista-formats.jpg',
        alt: 'Advista Small, Medium, and Large billboard format inventory mockups',
        caption: 'Billboard Format Specs — Small (20×10 ft), Medium (30×15 ft), Large (40×20 ft)',
      },
      {
        src: './assets/img/advista-logo.png',
        alt: 'Advista brand logo reading Spaces That Work For You',
        caption: 'Brand Identity — Advista logo mark & tagline',
        contain: true,
      },
    ],
  },
  restaurant: {
    id: 'restaurant',
    index: '04',
    category: 'Web Development',
    shortTitle: 'Restaurant Website',
    title: 'Restaurant Website — Eat Right Food',
    subtitle: 'Single-page static restaurant layout crafted with HTML and CSS.',
    tools: ['HTML', 'CSS'],
    roleNote: 'Frontend Layout & Visual Presentation Project',
    overview:
      'A static single-page restaurant website built with HTML and CSS, focused on clear section rhythm, food photography presentation, and a clean navigation flow from hero to contact.',
    goal:
      'Practice frontend page layout, navigation structure, image-overlay cards, and multi-column content sections using core HTML and CSS.',
    highlights: [
      'Responsive CSS-driven hamburger navigation & anchor links',
      '3-category food showcase & 6-item visual menu grid',
      'Clean single-page structure from Hero to Testimonials & Contact UI',
    ],
    features: [
      'Top navigation bar with section anchor links and a CSS-driven mobile hamburger menu.',
      'Full-width hero showcase introducing the "Eat Right Food" heading and Menu CTA button.',
      'Two-column About Us section pairing introductory copy with food imagery.',
      'Three-card "Types of Food" category grid (Fruit, Vegetable, Grain) with hover overlays and external links.',
      'Six-item Food Menu grid combining circular food thumbnails, descriptions, and INR pricing labels.',
      'Customer Testimonials row and a static Contact Us UI section (visual form layout only — no backend mail handler).',
    ],
    workflowSteps: [
      { step: '01', title: 'Navigation & Hero', text: 'Minimal top bar paired with full-width food photography and centered CTA.' },
      { step: '02', title: 'About & Story', text: 'Balanced two-column introduction pairing text copy with clean produce imagery.' },
      { step: '03', title: 'Food Categories', text: 'Interactive Fruit, Vegetable, and Grain cards with hover overlay reveals.' },
      { step: '04', title: 'Menu & Feedback', text: 'Two-column circular menu grid, customer reviews row, and contact UI.' },
    ],
    gallery: [
      {
        src: './assets/img/restaurant-hero.jpg',
        alt: 'Real browser screenshot of Eat Right Food hero banner, navigation bar, and About section',
        caption: 'Live render — Navigation bar, Hero Showcase & About section',
      },
      {
        src: './assets/img/restaurant-categories.jpg',
        alt: 'Real browser screenshot of the Types of Food three-column category grid',
        caption: 'Live render — "Types of Food" category showcase (Fruit, Vegetable, Grain)',
      },
      {
        src: './assets/img/restaurant-menu.jpg',
        alt: 'Real browser screenshot of the Eat Right Food two-column menu grid',
        caption: 'Live render — Food Menu grid with circular imagery and pricing',
      },
    ],
  },
  'figma-01': {
    id: 'figma-01',
    index: '01',
    category: 'UI/UX Design',
    shortTitle: 'Figma Web Design Project 01',
    title: 'Figma Web Design Project 01',
    subtitle: 'UI design concept awaiting final Figma exports.',
    tools: ['Figma'],
    roleNote: 'UI/UX Design Project — Asset Pending',
    isPending: true,
    overview:
      'A website design project focused on creating a clean and visually appealing user interface.',
    pendingMessage:
      'Screenshots, project summary, and a Figma share link have not yet been added to the workspace. Once supplied, this case study can be updated directly with the authentic design exports and details.',
    checklist: [
      'Exported desktop and mobile UI screenshots from Figma',
      'Actual project title, brief, and target context',
      'Optional view-only Figma share link',
    ],
  },
  'figma-02': {
    id: 'figma-02',
    index: '02',
    category: 'UI/UX Design',
    shortTitle: 'Figma Web Design Project 02',
    title: 'Figma Web Design Project 02',
    subtitle: 'Creative website design concept awaiting final Figma exports.',
    tools: ['Figma'],
    roleNote: 'UI/UX Design Project — Asset Pending',
    isPending: true,
    overview:
      'A creative website design concept focused on modern layouts and user-friendly experiences.',
    pendingMessage:
      'Screenshots, project summary, and a Figma share link have not yet been added to the workspace. Once supplied, this case study can be updated directly with the authentic design exports and details.',
    checklist: [
      'Exported desktop and mobile UI screenshots from Figma',
      'Actual project title, brief, and target context',
      'Optional view-only Figma share link',
    ],
  },
};

window.PORTFOLIO_ORDER = ['advista', 'restaurant', 'figma-01', 'figma-02'];
